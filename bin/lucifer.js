#!/usr/bin/env node
/**
 * lucifer CLI entry — supports both published (dist) and local (tsx) runs.
 */
import { pathToFileURL } from 'node:url';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const distCli = join(__dirname, '..', 'dist', 'cli', 'index.js');
const srcCli = join(__dirname, '..', 'src', 'cli', 'index.ts');

async function main() {
  if (existsSync(distCli)) {
    const mod = await import(pathToFileURL(distCli).href);
    await (mod.runCli ?? mod.default)();
  } else if (existsSync(srcCli)) {
    // Dev path: register tsx if available
    try {
      await import('tsx/esm');
    } catch {
      // tsx may already be loaded via --import
    }
    const mod = await import(pathToFileURL(srcCli).href);
    await (mod.runCli ?? mod.default)();
  } else {
    console.error('lucifer-ui: could not find CLI bundle. Run `npm run build` first.');
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
