export interface Photo {
  src: string;
  caption: string;
  alt: string;
}

// ponytail: plain files in /public; switch to astro:assets <Image> if the originals get heavy.
export const photos: Photo[] = [
  { src: "/photos/fuji.jpg", caption: "Mt. Fuji", alt: "Mount Fuji above a forested shoreline and a lake with a small boat" },
  { src: "/photos/tokyo.jpg", caption: "Tokyo", alt: "A crowded Tokyo alley at night, lit by red paper lanterns" },
  { src: "/photos/kyoto.jpg", caption: "Kyoto", alt: "A path through rows of vermilion torii gates in Kyoto" },
];
