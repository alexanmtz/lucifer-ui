import readline from 'node:readline';
import {
  buildStories,
  CATEGORY_ORDER,
  type Story,
  type StoryAction,
  type StoryCategory,
} from './styleguide-data.js';
import { renderFrame, storiesInCategory } from './styleguide-frame.js';
import { themeManager, setTheme } from '../core/theme-manager.js';
import { FocusManager, createFocusable } from '../core/focus.js';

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
  interactMode: boolean;
  /** Per-story local state */
  storyStates: Map<string, Record<string, unknown>>;
  actions: StoryAction[];
  showCode: boolean;
  showActions: boolean;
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

function currentStory(state: StyleguideState): Story | undefined {
  const catStories = storiesInCategory(state.stories, state.category);
  return catStories[state.storyIndex] ?? catStories[0];
}

function ensureStoryState(state: StyleguideState, story: Story): Record<string, unknown> {
  if (!state.storyStates.has(story.id)) {
    state.storyStates.set(story.id, { ...(story.initialState ?? {}) });
  }
  return state.storyStates.get(story.id)!;
}

function pushAction(state: StyleguideState, name: string, args?: Record<string, unknown>): void {
  state.actions.push({ name, args });
  if (state.actions.length > 20) {
    state.actions.splice(0, state.actions.length - 20);
  }
}

/**
 * Interactive storybook-style component explorer for the terminal.
 * Chrome is built entirely from lucifer-ui components.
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
    const storyState = { ...(story.initialState ?? {}) };
    const frame = renderFrame({
      category: story.category,
      storyIndex: 0,
      stories: [story],
      theme: themeManager.theme,
      width: 80,
      interactMode: false,
      storyState,
      actions: [],
      showCode: true,
      showActions: true,
    });
    output.write(frame + '\n');
    return;
  }

  if (!interactive) {
    for (const cat of CATEGORY_ORDER) {
      output.write(`\n## ${cat.charAt(0).toUpperCase()}${cat.slice(1)}\n`);
      for (const s of storiesInCategory(stories, cat)) {
        output.write(`\n### ${s.name}\n`);
        const storyState = { ...(s.initialState ?? {}) };
        output.write(
          s.render({
            theme: themeManager.theme,
            state: storyState,
            setState: (p) => Object.assign(storyState, p),
            action: () => {},
            actions: [],
          }) + '\n',
        );
        if (s.code) {
          output.write(`\n\`\`\`\n${s.code}\n\`\`\`\n`);
        }
      }
    }
    return;
  }

  const state: StyleguideState = {
    category: 'atoms',
    storyIndex: 0,
    stories,
    interactMode: false,
    storyStates: new Map(),
    actions: [],
    showCode: true,
    showActions: true,
  };

  const focus = new FocusManager();
  for (const cat of CATEGORY_ORDER) {
    focus.register(
      createFocusable(`cat-${cat}`, 'tab', cat, {
        activate: () => {
          state.category = cat;
          state.storyIndex = 0;
          state.interactMode = false;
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
    const story = currentStory(state);
    const storyState = story ? ensureStoryState(state, story) : {};
    clearScreen(output);
    output.write(
      renderFrame({
        category: state.category,
        storyIndex: state.storyIndex,
        stories: state.stories,
        theme: themeManager.theme,
        width,
        interactMode: state.interactMode,
        storyState,
        actions: state.actions,
        showCode: state.showCode,
        showActions: state.showActions,
      }),
    );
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

      // Quit only when not interacting (Esc exits interact first)
      if (key.name === 'q' && !state.interactMode) {
        cleanup();
        resolve();
        return;
      }

      if (state.interactMode) {
        if (key.name === 'escape') {
          state.interactMode = false;
          paint();
          return;
        }
        const story = currentStory(state);
        if (story?.onKey) {
          const storyState = ensureStoryState(state, story);
          story.onKey(
            {
              name: key.name,
              sequence: str ?? '',
              ctrl: key.ctrl,
              shift: key.shift,
            },
            {
              theme: themeManager.theme,
              state: storyState,
              setState: (patch) => {
                Object.assign(storyState, patch);
              },
              action: (name, args) => pushAction(state, name, args),
              actions: state.actions,
            },
          );
          paint();
        }
        frames++;
        if (options.maxFrames !== undefined && frames >= options.maxFrames) {
          cleanup();
          resolve();
        }
        return;
      }

      if (key.name === 'escape' || (key.name === 'q' && state.interactMode)) {
        cleanup();
        resolve();
        return;
      }

      if (key.name === 'i' || (key.name === 'return' && currentStory(state)?.interactive)) {
        const story = currentStory(state);
        if (story?.interactive) {
          state.interactMode = true;
          ensureStoryState(state, story);
          pushAction(state, 'interact', { story: story.id });
          paint();
          return;
        }
      }

      if (key.name === 'c' && !key.ctrl) {
        state.showCode = !state.showCode;
        paint();
        return;
      }
      if (key.name === 'a' && !key.ctrl) {
        state.showActions = !state.showActions;
        paint();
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
        state.interactMode = false;
        paint();
        return;
      }
      if (key.name === 'right') {
        const idx = CATEGORY_ORDER.indexOf(state.category);
        state.category = CATEGORY_ORDER[(idx + 1) % CATEGORY_ORDER.length]!;
        state.storyIndex = 0;
        state.interactMode = false;
        paint();
        return;
      }

      const catStories = storiesInCategory(state.stories, state.category);
      if (key.name === 'up') {
        state.storyIndex = (state.storyIndex - 1 + catStories.length) % catStories.length;
        state.interactMode = false;
        paint();
        return;
      }
      if (key.name === 'down') {
        state.storyIndex = (state.storyIndex + 1) % catStories.length;
        state.interactMode = false;
        paint();
        return;
      }

      if (str >= '1' && str <= '5') {
        const i = parseInt(str, 10) - 1;
        if (CATEGORY_ORDER[i]) {
          state.category = CATEGORY_ORDER[i]!;
          state.storyIndex = 0;
          state.interactMode = false;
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
