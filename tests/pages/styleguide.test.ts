import { describe, it, expect } from 'vitest';
import { buildStories, CATEGORY_ORDER } from '../../src/pages/styleguide-data.js';
import { runStyleguide } from '../../src/pages/styleguide.js';
import { luciferTheme } from '../../src/themes/lucifer.js';
import { Writable } from 'node:stream';

describe('styleguide', () => {
  it('builds stories for all categories', () => {
    const stories = buildStories();
    expect(stories.length).toBeGreaterThan(15);
    for (const cat of CATEGORY_ORDER) {
      expect(stories.some((s) => s.category === cat)).toBe(true);
    }
  });

  it('each story renders non-empty output', () => {
    for (const story of buildStories()) {
      const out = story.render(luciferTheme);
      expect(out.length).toBeGreaterThan(0);
      expect(story.name).toBeTruthy();
      expect(story.description).toBeTruthy();
    }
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
