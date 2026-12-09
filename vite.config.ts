import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base relativa: o build funciona em qualquer subpasta de hospedagem estática.
export default defineConfig({
  base: './',
  plugins: [react()],
  server: { port: 5181 },
});
