export interface Project {
  name: string;
  /** File name in /public/sprites, without extension. */
  sprite: string;
  /** Empty space left of the drawing, in px at the full 176px width. Phones trim it so the ink lines up with the text. */
  spriteInset?: number;
  description: string;
  stack: string;
  years: string;
  url?: string;
  hidden?: boolean;
}

export interface ProjectGroup {
  title: string;
  projects: Project[];
}

export const projectGroups: ProjectGroup[] = [
  {
    title: "Client work",
    projects: [
      {
        name: "Vodafone & Ziggo app",
        sprite: "vfz",
        spriteInset: 34,
        description:
          "On the platform team of an app used by over a million customers. I automated the release pipeline, lead the team's frontend developers and migrated from React Native CLI to Expo.",
        stack: "React Native / Expo / NestJS / TypeScript",
        years: "2022 - now",
      },
      {
        name: "HyView",
        sprite: "hyv",
        spriteInset: 17,
        description:
          "One codebase for a white-label streaming platform that runs on web, iOS, Android, Apple TV and Android TV. I worked on accessibility and the monorepo setup.",
        stack: "React Native / Expo / TypeScript",
        years: "2026",
      },
      {
        name: "FM Group",
        sprite: "fmg",
        spriteInset: 17,
        description:
          "Frontend developer on five products for a group of flower-industry brands: white-label web and mobile apps, a merchandise app, a marketing site and the component library they share.",
        stack: "React Native / React",
        years: "2024 - 2026",
      },
    ],
  },
  {
    title: "My own projects",
    projects: [
      {
        name: "GitBar",
        url: "https://gitbar.app",
        sprite: "gtb",
        spriteInset: 17,
        description:
          "My macOS menu-bar app that sorts your pull requests by why they need you: needs work, ready to merge or blocked on you.",
        stack: "macOS / React Native / Swift",
        years: "2024 - 2026",
      },
      {
        name: "Wandrd",
        url: "https://wandrd.app",
        sprite: "wnd",
        spriteInset: 27,
        description:
          "A living 3D globe of every country you've been to. Cross a border and Wandrd adds it by itself, with no sign-up. Free on iOS.",
        stack: "React Native / Expo / Supabase",
        years: "2026",
      },
      {
        name: "Jot",
        url: "https://jot.lamars.io",
        sprite: "jot",
        spriteInset: 17,
        description:
          "Decides what the Vestaboard in my home says. Every minute it picks the message that fits the moment, and a public page shows the board and its last seven days.",
        stack: "Next.js / Supabase / TypeScript",
        years: "2026",
      },
      {
        name: "Brulo",
        hidden: true,
        sprite: "brl",
        description:
          "An app for saving the recipes you want to cook, so they are all in one place.",
        stack: "iOS / Android / Web",
        years: "[YEAR]",
      },
    ],
  },
];

/** Drops hidden projects, and groups left without any. */
export const visibleProjectGroups: ProjectGroup[] = projectGroups
  .map((group) => ({
    ...group,
    projects: group.projects.filter((project) => !project.hidden),
  }))
  .filter((group) => group.projects.length > 0);
