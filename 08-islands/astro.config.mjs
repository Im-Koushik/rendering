import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

// Same SSG output as Strategy 04, but with React integration enabled so we can
// mark individual components for client-side hydration ("islands").
export default defineConfig({
  output: 'static',
  integrations: [react()],
  server: { port: 3008 },
});
