import { describe, it, expect } from 'vitest';
import { buildStories, CATEGORY_ORDER } from '../../src/pages/styleguide-data.js';
import { runStyleguide } from '../../src/pages/styleguide.js';
import { renderFrame, createStoryContext } from '../../src/pages/styleguide-frame.js';
import { luciferTheme } from '../../src/themes/lucifer.js';
import { Writable } from 'node:stream';

describe('styleguide', () => {
  it('builds stories for all categories with code', () => {
    const stories = buildStories();
    expect(stories.length).toBeGreaterThan(20);
    for (const cat of CATEGORY_ORDER) {
      expect(stories.some((s) => s.category === cat)).toBe(true);
    }
    for (const story of stories) {
      expect(story.code.length).toBeGreaterThan(0);
      const state = { ...(story.initialState ?? {}) };
      const out = story.render(
        createStoryContext({
          theme: luciferTheme,
          state,
          setState: (p) => Object.assign(state, p),
          action: () => {},
          actions: [],
        }),
      );
      expect(out.length).toBeGreaterThan(0);
      expect(story.name).toBeTruthy();
      expect(story.description).toBeTruthy();
    }
  });

  it('has interactive stories with onKey', () => {
    const interactive = buildStories().filter((s) => s.interactive);
    expect(interactive.length).toBeGreaterThanOrEqual(5);
    for (const s of interactive) {
      expect(s.onKey).toBeTypeOf('function');
    }
  });

  it('renderFrame includes code and actions panels', () => {
    const stories = buildStories();
    const frame = renderFrame({
      category: 'atoms',
      storyIndex: 0,
      stories,
      theme: luciferTheme,
      width: 80,
      interactMode: false,
      storyState: {},
      actions: [{ name: 'click', args: { label: 'Go' } }],
      showCode: true,
      showActions: true,
    });
    expect(frame).toContain('STYLEGUIDE');
    expect(frame.toLowerCase()).toMatch(/usage|code/);
    expect(frame).toContain('click');
  });

  it('interactive button onKey opens modal path', () => {
    const story = buildStories().find((s) => s.id === 'atom-button')!;
    const state = { ...(story.initialState ?? {}) };
    const actions: { name: string; args?: Record<string, unknown> }[] = [];
    const ctx = createStoryContext({
      theme: luciferTheme,
      state,
      setState: (p) => Object.assign(state, p),
      action: (n, a) => actions.push({ name: n, args: a }),
      actions,
    });
    story.onKey?.({ name: 'return', sequence: '\r' }, ctx);
    expect(state.modalOpen).toBe(true);
    expect(actions.some((a) => a.name === 'click')).toBe(true);
    story.onKey?.({ name: 'y', sequence: 'y' }, ctx);
    expect(state.modalOpen).toBe(false);
  });

  it('runStyleguide story mode', async () => {
    let data = '';
    const out = new Writable({
      write(chunk, _enc, cb) {
        data += chunk.toString();
        cb();
      },
    });
    await runStyleguide({ storyId: 'atom-button', output: out, interactive: false });
    expect(data).toContain('Button');
  });

  it('runStyleguide dump mode', async () => {
    let data = '';
    const out = new Writable({
      write(chunk, _enc, cb) {
        data += chunk.toString();
        cb();
      },
    });
    await runStyleguide({ interactive: false, output: out });
    expect(data).toContain('Atoms');
    expect(data).toContain('Molecules');
  });

  it('runStyleguide unknown story', async () => {
    let data = '';
    const out = new Writable({
      write(chunk, _enc, cb) {
        data += chunk.toString();
        cb();
      },
    });
    await runStyleguide({ storyId: 'nope', output: out });
    expect(data).toContain('Unknown story');
  });
});
