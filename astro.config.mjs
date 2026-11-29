// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Used for absolute URLs (link-preview image, canonical).
  site: 'https://lamars.io',
  // Pages from the previous lamars.io, so old links and search results keep working.
  redirects: {
    '/about': '/#about',
    '/photography': '/#photography',
    '/work/vfz-app': '/#work',
    '/work/fm-group': '/#work',
  },
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Archivo',
      cssVariable: '--font-heading',
      weights: ['500', '800', '900'],
      fallbacks: ['sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'IBM Plex Sans',
      cssVariable: '--font-body',
      weights: ['400', '500', '600'],
      fallbacks: ['sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'IBM Plex Mono',
      cssVariable: '--font-mono',
      weights: ['400'],
      fallbacks: ['monospace'],
    },
  ],
});
