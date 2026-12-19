import { msw } from 'msw/vite';

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  vite: {
    // Nuxt sets Vite's `base` to `/_nuxt/`, while pages are served from `/`.
    plugins: [msw()],
  },
});
