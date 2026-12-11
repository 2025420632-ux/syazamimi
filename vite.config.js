import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
export default defineConfig({
  // This repository is published at https://<account>.github.io/syazamimi/.
  base: '/syazamimi/',
  plugins: [tailwindcss()]
});
