import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // intentionally NOT enabling SSR — this is pure CSR.
});
