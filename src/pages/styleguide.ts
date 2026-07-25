import readline from 'node:readline';
import {
  buildStories,
  CATEGORY_LABELS,
  CATEGORY_ORDER,
  type Story,
  type StoryCategory,
} from './styleguide-data.js';
import { themeManager, setTheme, listThemes } from '../core/theme-manager.js';
import { FocusManager, createFocusable } from '../core/focus.js';
import { style } from '../core/colorize.js';
import { HeaderFooterLayout } from '../templates/header-footer.js';
import { Menu } from '../molecules/menu.js';
import { Text } from '../atoms/text.js';
import { Breadcrumb } from '../molecules/breadcrumb.js';
import type { Theme } from '../core/types.js';

export interface StyleguideOptions {
  /** Initial theme id */
  theme?: string;
  /** stdin/stdout for testing */
  input?: NodeJS.ReadableStream;
  output?: NodeJS.WritableStream;
  /** Exit after N frames (tests) */
  maxFrames?: number;
  /** Non-interactive: print one story and exit */
  storyId?: string;
  /** Disable raw mode (for CI dumps) */
  interactive?: boolean;
}

interface StyleguideState {
  category: StoryCategory;
  storyIndex: number;
  stories: Story[];
}

function storiesInCategory(all: Story[], cat: StoryCategory): Story[] {
  return all.filter((s) => s.category === cat);
}

function clearScreen(out: NodeJS.WritableStream): void {
  out.write('\x1b[2J\x1b[H');
}

function hideCursor(out: NodeJS.WritableStream): void {
  out.write('\x1b[?25l');
}

function showCursor(out: NodeJS.WritableStream): void {
  out.write('\x1b[?25h');
}

function renderFrame(state: StyleguideState, theme: Theme, width: number): string {
  const catStories = storiesInCategory(state.stories, state.category);
  const story = catStories[state.storyIndex] ?? catStories[0];
  const themes = listThemes();

  const nav = Menu({
    title: 'Components',
    items: catStories.map((s) => ({
      id: s.id,
      label: s.name,
    })),
    selectedId: story?.id,
    theme,
    width: 24,
  });

  const catTabs = CATEGORY_ORDER.map((c) => {
    const label = ` ${CATEGORY_LABELS[c]} `;
    if (c === state.category) {
      return style(label, {
        color: theme.colors.primaryText,
        background: theme.colors.primary,
        bold: true,
      });
    }
    return style(label, { color: theme.colors.textMuted });
  }).join(style(' ', { color: theme.colors.border }));

  const crumb = Breadcrumb({
    items: [
      { id: 'sg', label: 'Styleguide' },
      { id: 'cat', label: CATEGORY_LABELS[state.category] },
      { id: 'story', label: story?.name ?? '—' },
    ],
    theme,
  }).output;

  const themeBar = style(
    `Theme: ${theme.meta.name} (${theme.meta.mode})  [${themes.map((t) => t.meta.id).join(' · ')}]`,
    { color: theme.colors.textMuted, dim: true },
  );

  const desc = story
    ? Text({ children: story.description, theme, variant: 'muted' }).output
    : '';

  const preview = story ? story.render(theme) : 'No story selected';

  const body = [
    catTabs,
    crumb,
    themeBar,
    '',
    nav.output,
    '',
    style('─'.repeat(Math.min(width, 72)), { color: theme.colors.border }),
    desc,
    '',
    preview,
  ].join('\n');

  return HeaderFooterLayout({
    headerLeft: '◆ lucifer-ui',
    header: 'STYLEGUIDE',
    headerRight: `v0.1.0`,
    footer:
      '↑↓ stories  ←→ categories  t/T theme  Tab focus  Enter open  q quit',
    children: body,
    width: Math.min(width, 80),
    theme,
  }).output;
}

/**
 * Interactive storybook-style component explorer for the terminal.
 */
export async function runStyleguide(options: StyleguideOptions = {}): Promise<void> {
  const input = options.input ?? process.stdin;
  const output = options.output ?? process.stdout;
  const interactive = options.interactive ?? Boolean(process.stdin.isTTY);

  if (options.theme) {
    setTheme(options.theme);
  }

  const stories = buildStories();

  if (options.storyId) {
    const story = stories.find((s) => s.id === options.storyId);
    if (!story) {
      output.write(`Unknown story: ${options.storyId}\n`);
      return;
    }
    output.write(story.render(themeManager.theme) + '\n');
    return;
  }

  if (!interactive) {
    // Dump overview of all stories
    for (const cat of CATEGORY_ORDER) {
      output.write(`\n## ${CATEGORY_LABELS[cat]}\n`);
      for (const s of storiesInCategory(stories, cat)) {
        output.write(`\n### ${s.name}\n`);
        output.write(s.render(themeManager.theme) + '\n');
      }
    }
    return;
  }

  const state: StyleguideState = {
    category: 'atoms',
    storyIndex: 0,
    stories,
  };

  const focus = new FocusManager();
  for (const cat of CATEGORY_ORDER) {
    focus.register(
      createFocusable(`cat-${cat}`, 'tab', CATEGORY_LABELS[cat], {
        activate: () => {
          state.category = cat;
          state.storyIndex = 0;
        },
      }),
    );
  }
  focus.register(
    createFocusable('theme-cycle', 'button', 'Cycle theme', {
      activate: () => themeManager.cycle(1),
    }),
  );

  const width = (output as NodeJS.WriteStream).columns ?? 80;

  const paint = (): void => {
    clearScreen(output);
    output.write(renderFrame(state, themeManager.theme, width));
  };

  hideCursor(output);
  paint();

  const unsub = themeManager.subscribe(() => paint());

  readline.emitKeypressEvents(input as NodeJS.ReadStream);
  if ((input as NodeJS.ReadStream).isTTY) {
    (input as NodeJS.ReadStream).setRawMode(true);
  }
  input.resume();

  await new Promise<void>((resolve) => {
    let frames = 0;

    const onKey = (str: string, key: readline.Key): void => {
      if (!key) return;

      if (key.ctrl && key.name === 'c') {
        cleanup();
        resolve();
        return;
      }
      if (key.name === 'q' || key.name === 'escape') {
        cleanup();
        resolve();
        return;
      }

      if (key.name === 't') {
        themeManager.cycle(key.shift ? -1 : 1);
        return; // paint via subscribe
      }

      if (key.name === 'left') {
        const idx = CATEGORY_ORDER.indexOf(state.category);
        state.category = CATEGORY_ORDER[(idx - 1 + CATEGORY_ORDER.length) % CATEGORY_ORDER.length]!;
        state.storyIndex = 0;
        paint();
        return;
      }
      if (key.name === 'right') {
        const idx = CATEGORY_ORDER.indexOf(state.category);
        state.category = CATEGORY_ORDER[(idx + 1) % CATEGORY_ORDER.length]!;
        state.storyIndex = 0;
        paint();
        return;
      }

      const catStories = storiesInCategory(state.stories, state.category);
      if (key.name === 'up') {
        state.storyIndex = (state.storyIndex - 1 + catStories.length) % catStories.length;
        paint();
        return;
      }
      if (key.name === 'down') {
        state.storyIndex = (state.storyIndex + 1) % catStories.length;
        paint();
        return;
      }

      // Digit shortcuts for categories
      if (str >= '1' && str <= '5') {
        const i = parseInt(str, 10) - 1;
        if (CATEGORY_ORDER[i]) {
          state.category = CATEGORY_ORDER[i]!;
          state.storyIndex = 0;
          paint();
          return;
        }
      }

      if (focus.handleKey(str, { shift: key.shift, name: key.name })) {
        paint();
      }

      frames++;
      if (options.maxFrames !== undefined && frames >= options.maxFrames) {
        cleanup();
        resolve();
      }
    };

    const cleanup = (): void => {
      input.removeListener('keypress', onKey);
      if ((input as NodeJS.ReadStream).isTTY) {
        (input as NodeJS.ReadStream).setRawMode(false);
      }
      showCursor(output);
      unsub();
      output.write('\n');
    };

    input.on('keypress', onKey);
  });
}

export { buildStories, renderFrame };
