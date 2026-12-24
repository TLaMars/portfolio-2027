export interface Experience {
  title: string;
  place: string;
  years: string;
  note?: string;
}

/** Newest first: the first entry is highlighted as the current one. */
export const experience: Experience[] = [
  {
    title: "React Native / Web / TypeScript Developer",
    place: "Hypersolid (previously Triple), Alkmaar",
    years: "2021 - now",
    note: "Apps for Vodafone & Ziggo, HyView and FM\u00a0Group.",
  },
  { title: "Junior Fullstack Developer", place: "Just-Internet, Haarlem", years: "2019 - 2020" },
  { title: "Information Technology", place: "Hogeschool Inholland, Haarlem", years: "2017 - 2021" },
];
