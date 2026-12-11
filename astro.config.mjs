import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://getoja.netlify.app',
  trailingSlash: 'never',
  build: { format: 'file' },
});