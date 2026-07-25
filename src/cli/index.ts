import { Command } from 'commander';
import { runStyleguide } from '../pages/styleguide.js';
import { listThemes, setTheme } from '../core/theme-manager.js';
import { themeIds } from '../themes/index.js';

export async function runCli(argv: string[] = process.argv): Promise<void> {
  const program = new Command();

  program
    .name('lucifer')
    .description('Lucifer UI — terminal design system CLI')
    .version('0.2.0');

  program
    .command('styleguide')
    .alias('sg')
    .description('Interactive storybook-style component explorer')
    .option('-t, --theme <id>', 'Initial theme id', 'lucifer')
    .option('-s, --story <id>', 'Render a single story and exit')
    .option('--dump', 'Non-interactive dump of all stories', false)
    .action(async (opts: { theme?: string; story?: string; dump?: boolean }) => {
      if (opts.theme) {
        try {
          setTheme(opts.theme);
        } catch (e) {
          console.error((e as Error).message);
          console.error(`Available themes: ${themeIds().join(', ')}`);
          process.exitCode = 1;
          return;
        }
      }
      await runStyleguide({
        theme: opts.theme,
        storyId: opts.story,
        interactive: opts.dump ? false : undefined,
      });
    });

  program
    .command('themes')
    .description('List available color themes')
    .action(() => {
      for (const t of listThemes()) {
        console.log(
          `${t.meta.id.padEnd(12)} ${t.meta.mode.padEnd(6)} ${t.meta.name} — ${t.meta.description}`,
        );
      }
    });

  await program.parseAsync(argv);
}

export default runCli;
