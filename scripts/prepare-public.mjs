import { cp, mkdir, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
const root = new URL('../', import.meta.url);
const output = new URL('../.astro-public/', import.meta.url);
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
for (const folder of ['images', 'assets', 'project']) {
  await cp(new URL(folder, root), new URL(folder, output), { recursive: true });
}
console.log('Prepared homepage and FeCoSplat public assets.');

// The paper homepage is served by src/pages/project/fecosplat/index.astro.
await rm(new URL('project/fecosplat/index.html', output), { force: true });
