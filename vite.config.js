import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' makes the built site work from any folder or subpath
// (GitHub Pages, Netlify, Vercel, or just opening it from a static host).
export default defineConfig({
  plugins: [react()],
  base: './',
});
