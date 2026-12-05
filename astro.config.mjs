// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  site: 'https://itmaity.info',

  // English stays at the root. Reviewed translations use /<locale>/.
  // redirectToDefaultLocale stays off so the build does not add an /en/ route
  // that is not in the manual sitemap.
  i18n: {
    locales: ['en', 'bn', 'hi', 'ta', 'te', 'mr', 'gu', 'kn'],
    defaultLocale: 'en',
    routing: {
      prefixDefaultLocale: false,
      redirectToDefaultLocale: false,
    },
  },

  // One page, one stylesheet. It is cached separately instead of inlined into
  // every page, which keeps the HTML small now that the stylesheet carries the
  // embedded brand font.
  build: {
    inlineStylesheets: 'never',
  },

  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        '@': '/src',
      },
    },
    // Pre-bundle the animation stack up front. Otherwise Vite discovers these
    // lazily as islands hydrate, re-optimizes mid-session, and pages still
    // holding the old hashes get 550s and never hydrate.
    optimizeDeps: {
      include: [
        'react',
        'react-dom',
        'react-dom/client',
        'react/jsx-dev-runtime',
        'motion/react',
        'gsap',
        'gsap/ScrollTrigger',
        'gsap/SplitText',
        '@gsap/react',
        'lenis',
        '@hugeicons/react',
        '@hugeicons/core-free-icons',
      ],
    },
  },

  integrations: [react()],
});