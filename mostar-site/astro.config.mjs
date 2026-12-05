import { defineConfig } from 'astro/config';

// Set SITE_URL at build time (for example https://your-domain) so canonical links are emitted.
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
});
