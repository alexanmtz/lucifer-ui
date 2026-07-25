/**
 * Smoke-run all examples in demo / non-interactive mode.
 */
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

const jobs = [
  ['node', ['examples/basic.mjs']],
  ['node', ['examples/chat.mjs', '--demo']],
  ['node', ['examples/financial-report.mjs']],
  ['node', ['examples/help-docs.mjs', '--demo']],
  ['node', ['examples/lucifer-msdos/index.mjs', '--demo']],
  ['node', ['examples/dashboard.mjs']],
  ['node', ['examples/login.mjs', '--demo']],
  ['node', ['examples/deploy.mjs']],
  ['node', ['examples/file-browser.mjs']],
  ['node', ['examples/wizard.mjs', '--demo']],
  ['node', ['examples/ink-app/demo.mjs']],
];

let failed = 0;
for (const [cmd, args] of jobs) {
  const label = args.filter((a) => a.includes('examples')).join(' ') || args.join(' ');
  process.stdout.write(`→ ${label} … `);
  const r = spawnSync(cmd, args, {
    cwd: root,
    encoding: 'utf8',
    env: { ...process.env, FORCE_COLOR: '1' },
  });
  if (r.status !== 0) {
    failed++;
    console.log('FAIL');
    if (r.stderr) console.error(r.stderr);
    if (r.stdout) console.error(r.stdout.slice(0, 500));
  } else {
    console.log('ok');
  }
}

if (failed) {
  console.error(`\n${failed} example(s) failed`);
  process.exit(1);
}
console.log(`\nAll ${jobs.length} examples passed`);
