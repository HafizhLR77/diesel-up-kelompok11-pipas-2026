import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // base './' = path relatif, wajib untuk GitHub Pages (situs disajikan di
  // https://<user>.github.io/<repo>/, bukan di root domain)
  base: './',
  plugins: [react(), tailwindcss()],
});
