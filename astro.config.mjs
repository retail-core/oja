import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://getoja.ng',
  trailingSlash: 'never',
  build: { format: 'file' },
});
