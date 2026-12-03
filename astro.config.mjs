// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  site: 'https://itmaity.info',

  // One page, one stylesheet: inlining it removes the only render-blocking
  // request between the HTML and first paint.
  build: {
    inlineStylesheets: 'always',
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