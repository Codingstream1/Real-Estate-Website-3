import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './', // important so assets load correctly on Vercel
  build: {
    outDir: 'dist',
  },
});
