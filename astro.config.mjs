import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import offlinePWA from './scripts/pwa.mjs';
export default defineConfig({ integrations: [react(),offlinePWA()], output: "static", devToolbar:{enabled:false} });
