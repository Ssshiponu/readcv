import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://mohin.tech',
  output: 'static',
  build: {
    assets: '_astro',
  },
});
