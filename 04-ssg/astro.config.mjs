import { defineConfig } from 'astro/config';

// Strategy 4 — pure SSG. output: 'static' is default; included for clarity.
// Astro's killer feature: ships ZERO JavaScript by default. The build output
// is plain HTML + CSS, served as static files. Add interactivity later (Islands).
export default defineConfig({
  output: 'static',
  server: { port: 3004 },
});
