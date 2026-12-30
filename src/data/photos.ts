import type { ImageMetadata } from "astro";
import osaka from "../assets/photos/osaka.webp";
import yosemite from "../assets/photos/yosemite.webp";
import tokyo from "../assets/photos/tokyo.webp";

export interface Photo {
  src: ImageMetadata;
  caption: string;
  alt: string;
}

export const photos: Photo[] = [
  {
    src: osaka,
    caption: "Osaka",
    alt: "Rows of small red and white daruma dolls in a sunlit wooden shelf",
  },
  { src: yosemite, caption: "Yosemite", alt: "Clouds drifting past El Capitan above a dark forested valley" },
  { src: tokyo, caption: "Tokyo", alt: "Tokyo Tower rising between the curved roofs of a temple" },
];
