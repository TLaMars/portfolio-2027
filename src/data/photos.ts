import type { ImageMetadata } from "astro";
import fuji from "../assets/photos/fuji.webp";
import tokyo from "../assets/photos/tokyo.webp";
import kyoto from "../assets/photos/kyoto.webp";

export interface Photo {
  src: ImageMetadata;
  caption: string;
  alt: string;
}

// Sources are 1600px WebP; <Image> in PhotoGrid serves smaller sizes per screen.
export const photos: Photo[] = [
  {
    src: fuji,
    caption: "Mt. Fuji",
    alt: "Mount Fuji wrapped in clouds above a forested shoreline, with a small boat on the lake",
  },
  { src: tokyo, caption: "Tokyo", alt: "Tokyo Tower rising between the curved roofs of a temple" },
  { src: kyoto, caption: "Kyoto", alt: "Sunlight on rows of vermilion torii gates inscribed with black characters" },
];
