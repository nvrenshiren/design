import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { dirname, relative, resolve, sep } from 'node:path';
import { isPublic, publicFiles } from './serve.mjs';

async function filesIn(directory) {
  const entries = await readdir(directory, { recursive: true, withFileTypes: true });
  return entries.filter(entry => entry.isFile()).map(entry =>
    relative(directory, resolve(entry.parentPath, entry.name)).split(sep).join('/')
  );
}

export async function buildSite(root, { check = false } = {}) {
  const output = resolve(root, 'dist');
  const files = new Map();
  for (const path of publicFiles) files.set(path.slice(1), path.slice(1));

  // Keep existing /dist/... download URLs independent of the build directory.
  for (const source of ['distribution', 'docs', 'theme', 'tokens', 'vendor']) {
    const target = source === 'distribution' ? 'dist' : source;
    for (const file of await filesIn(resolve(root, source))) {
      const path = `${target}/${file}`;
      if (isPublic('/' + path)) files.set(path, `${source}/${file}`);
    }
  }

  if (check) {
    const extra = (await filesIn(output)).find(path => !files.has(path));
    if (extra) throw new Error(`Unexpected dist/${extra}. Run pnpm build.`);
  } else {
    await rm(output, { recursive: true, force: true });
  }

  for (const [path, source] of files) {
    const destination = resolve(output, path);
    let data = await readFile(resolve(root, source));
    if (path === 'README.md' || path === 'DESIGN.md') {
      data = Buffer.from(data.toString('utf8').replaceAll('](distribution/', '](dist/'));
    }
    if (check) {
      const current = await readFile(destination).catch(() => null);
      if (!current?.equals(data)) throw new Error(`Missing or stale dist/${path}. Run pnpm build.`);
    } else {
      await mkdir(dirname(destination), { recursive: true });
      await writeFile(destination, data);
    }
  }
  console.log(`${check ? 'Checked' : 'Built'} dist/ (${files.size} static files).`);
}
