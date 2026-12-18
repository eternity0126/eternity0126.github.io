import { defineConfig } from 'astro/config';
export default defineConfig({ site: 'https://eternity0126.github.io', publicDir: './.astro-public', output: 'static', redirects: { '/about': '/', '/about.html': '/' } });
