export interface Project {
  name: string;
  /** File name in /public/sprites, without extension. */
  sprite: string;
  description: string;
  stack: string;
  years: string;
  /** Leave the project out of the overview without deleting its data. */
  hidden?: boolean;
}

export interface ProjectGroup {
  title: string;
  note: string;
  direction: "inbound" | "outbound";
  projects: Project[];
}

export const projectGroups: ProjectGroup[] = [
  {
    title: "Inbound",
    note: "Client work, at Triple / Hypersolid",
    direction: "inbound",
    projects: [
      {
        name: "VFZ App",
        sprite: "vfz",
        description:
          "Platform work on the Vodafone & Ziggo app, used by over a million customers: automated releases, a healthy codebase and the Ziggo rebrand.",
        stack: "React Native / TypeScript",
        years: "2022 - now",
      },
      {
        name: "HyView",
        sprite: "hyv",
        description:
          "A white-label streaming platform built with React Native, Expo and TypeScript, for the web, iOS, Android, Apple TV and Android TV.",
        stack: "React Native / Expo / TypeScript",
        years: "2026",
      },
      {
        name: "FM Group",
        sprite: "fmg",
        description:
          "White-label web and mobile apps for the flower industry, built on one shared React Native component library.",
        stack: "React Native / React",
        years: "2024 - 2026",
      },
    ],
  },
  {
    title: "Outbound",
    note: "My own projects",
    direction: "outbound",
    projects: [
      {
        name: "GitBar",
        sprite: "gtb",
        description:
          "A macOS menu-bar app for the pull requests waiting on you, so reviews never stall.",
        stack: "macOS / React Native / Swift",
        years: "2024 - 2026",
      },
      {
        name: "Wandrd",
        sprite: "wnd",
        description:
          "Track every country you have visited on an interactive 3D globe.",
        stack: "iOS",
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

/** Groups with hidden projects removed; groups left without projects are dropped. */
export const visibleProjectGroups: ProjectGroup[] = projectGroups
  .map((group) => ({ ...group, projects: group.projects.filter((project) => !project.hidden) }))
  .filter((group) => group.projects.length > 0);
