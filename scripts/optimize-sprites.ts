/**
 * Builds an animated, optimized sprite SVG from the two Figma frame exports.
 *
 * Usage: pnpm sprite <name> <frame-a.svg> <frame-b.svg>
 *   e.g. pnpm sprite vfz ~/Downloads/vfz-a.svg ~/Downloads/vfz-b.svg
 * Writes public/sprites/<name>.svg.
 *
 * Export the input in Figma: Components → "Sprite board/<NAME>" → the Frame=A and Frame=B
 * variants → Export → SVG. Each export draws the 40x26 pixel-art sprite as axis-aligned
 * rectangles on a 3.54px grid at (17, 14) inside a 176x120 board; later paths paint over
 * earlier ones. This script re-encodes that on the pixel grid (one path per color, merged
 * rectangles, whole-number coordinates) and swaps the frames every 0.7s like the Figma
 * prototype. Output renders pixel-identical to the export.
 */
import { readFileSync, writeFileSync } from "node:fs";

const ORIGIN_X = 17;
const ORIGIN_Y = 14;
const CELL = 3.54;
const COLS = 40;
const ROWS = 26;
const BOARD_W = 176;
const BOARD_H = 120;

// Frame A <-> Frame B every 0.7s, instant swap; frame A only when motion is reduced.
const STYLE =
  "<style>" +
  ".b{visibility:hidden}" +
  "@media (prefers-reduced-motion:no-preference){" +
  ".a,.b{animation:flip 1.4s step-end infinite}" +
  ".b{animation-delay:-.7s}}" +
  "@keyframes flip{0%{visibility:visible}50%,100%{visibility:hidden}}" +
  "</style>";

type Grid = Map<string, string>; // "col,row" -> "#rrggbb"

function toCell(value: string, origin: number): number {
  const cell = (Number(value) - origin) / CELL;
  if (Math.abs(cell - Math.round(cell)) > 1e-3) throw new Error(`Off-grid coordinate ${value}`);
  return Math.round(cell);
}

function rasterize(svg: string): Grid {
  const grid: Grid = new Map();
  for (const [, attrs] of svg.matchAll(/<path ([^>]*)\/>/g)) {
    if (/opacity|fill-rule/.test(attrs)) throw new Error(`Unsupported path attributes: ${attrs}`);
    const d = attrs.match(/d="([^"]*)"/)?.[1];
    const fill = attrs.match(/fill="(#[0-9A-Fa-f]{6})"/)?.[1]?.toLowerCase();
    if (!d || !fill) throw new Error(`Path without d or solid fill: ${attrs}`);

    const rects = [...d.matchAll(/M([\d.]+) ([\d.]+)H([\d.]+)V([\d.]+)H([\d.]+)V([\d.]+)Z/g)];
    if (rects.length !== (d.match(/M/g) ?? []).length) throw new Error(`Non-rectangle subpath in: ${d.slice(0, 80)}`);

    for (const [, x1, y1, x2, y2, x3, y3] of rects) {
      if (x1 !== x3 || y1 !== y3) throw new Error(`Not a closed rectangle: ${d.slice(0, 80)}`);
      const [c1, c2] = [toCell(x1, ORIGIN_X), toCell(x2, ORIGIN_X)].sort((a, b) => a - b);
      const [r1, r2] = [toCell(y1, ORIGIN_Y), toCell(y2, ORIGIN_Y)].sort((a, b) => a - b);
      // Clip to the sprite bounds, like the export's clip-path.
      for (let c = Math.max(c1, 0); c < Math.min(c2, COLS); c++)
        for (let r = Math.max(r1, 0); r < Math.min(r2, ROWS); r++) grid.set(`${c},${r}`, fill);
    }
  }
  if (grid.size === 0) throw new Error("No sprite pixels found");
  return grid;
}

/** Greedy rectangle cover: horizontal runs, extended downwards. */
function rects(cells: Set<string>): [number, number, number, number][] {
  const left = new Set(cells);
  const out: [number, number, number, number][] = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; ) {
      if (!left.has(`${c},${r}`)) {
        c++;
        continue;
      }
      let w = 1;
      while (left.has(`${c + w},${r}`)) w++;
      let h = 1;
      while (Array.from({ length: w }, (_, i) => left.has(`${c + i},${r + h}`)).every(Boolean)) h++;
      for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) left.delete(`${c + i},${r + j}`);
      out.push([c, r, w, h]);
      c += w;
    }
  }
  return out;
}

function paths(grid: Grid): string {
  const byColor = new Map<string, Set<string>>();
  for (const [cell, color] of grid) {
    if (!byColor.has(color)) byColor.set(color, new Set());
    byColor.get(color)!.add(cell);
  }
  return [...byColor.keys()]
    .sort()
    .map((color) => {
      const d = rects(byColor.get(color)!)
        .map(([x, y, w, h]) => `M${x} ${y}h${w}v${h}h-${w}z`)
        .join("");
      return `<path fill="${color}" d="${d}"/>`;
    })
    .join("");
}

function build(frameA: string, frameB: string): string {
  const a = rasterize(frameA);
  const b = rasterize(frameB);

  // Share a color only when it is identical in both frames. Splitting one color region
  // across two paths leaves anti-aliasing seams where the pieces meet mid-pixel.
  const cellsOf = (grid: Grid, color: string) =>
    [...grid].filter(([, v]) => v === color).map(([k]) => k).sort().join(" ");
  const same = new Set([...new Set([...a.values(), ...b.values()])].filter((c) => cellsOf(a, c) === cellsOf(b, c)));
  const pick = (grid: Grid, shared: boolean): Grid => new Map([...grid].filter(([, v]) => same.has(v) === shared));

  // viewBox in grid units, so the board stays 176x120 with the sprite at (17, 14).
  const viewBox = [-ORIGIN_X / CELL, -ORIGIN_Y / CELL, BOARD_W / CELL, BOARD_H / CELL]
    .map((v) => Number(v.toPrecision(6)))
    .join(" ");

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${BOARD_W}" height="${BOARD_H}" viewBox="${viewBox}">` +
    STYLE +
    paths(pick(a, true)) +
    `<g class="a">${paths(pick(a, false))}</g>` +
    `<g class="b">${paths(pick(b, false))}</g>` +
    "</svg>\n"
  );
}

const [name, frameAPath, frameBPath] = process.argv.slice(2);
if (!name || !frameAPath || !frameBPath || !/^[a-z0-9-]+$/.test(name)) {
  console.error("Usage: pnpm sprite <name> <frame-a.svg> <frame-b.svg>");
  process.exit(1);
}

const output = `public/sprites/${name}.svg`;
const svg = build(readFileSync(frameAPath, "utf8"), readFileSync(frameBPath, "utf8"));
writeFileSync(output, svg);
console.log(`${output}: ${svg.length} bytes`);
