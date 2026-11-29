// TODO: confirm the real addresses before going live.
export const links = {
  email: "mailto:hello@lamars.io",
  linkedin: "https://www.linkedin.com/",
  github: "https://github.com/",
};

// Root-relative hashes so the nav also works from subpages.
export const nav = [
  { id: "work", label: "Work", href: "/#work" },
  { id: "about", label: "About", href: "/#about" },
  { id: "photography", label: "Photography", href: "/#photography" },
] as const;

export type NavId = (typeof nav)[number]["id"];
