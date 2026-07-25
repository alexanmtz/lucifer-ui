import { describe, it, expect } from 'vitest';
import {
  createLuciferState,
  handleLuciferKey,
  resolveAnswer,
  GENTLE,
} from '../../examples/lucifer-msdos/algorithm.mjs';

describe('lucifer-msdos algorithm (example)', () => {
  it('mask mode captures answer while showing gentle words', () => {
    let s = createLuciferState({ locale: 'en-US' });
    s = handleLuciferKey(s, { sequence: ';' });
    expect(s.maskActive).toBe(true);
    for (const ch of 'Hi') {
      s = handleLuciferKey(s, { sequence: ch });
    }
    expect(s.originalAnswer).toBe('Hi');
    expect(s.visible).toBe(GENTLE['en-US'].slice(0, 2));
    s = handleLuciferKey(s, { name: 'return', sequence: '\r' });
    expect(s.maskActive).toBe(false);
    s = handleLuciferKey(s, { sequence: '?' });
    s = handleLuciferKey(s, { name: 'return', sequence: '\r' });
    expect(s.phase).toBe('answered');
    expect(s.answer).toBe('Hi');
  });

  it('without mask returns rude path via resolveAnswer empty', () => {
    expect(resolveAnswer('', 'rude')).toBe('rude');
    expect(resolveAnswer('x', 'rude')).toBe('x');
  });

  it('backspace in mask trims answer and visible', () => {
    let s = createLuciferState();
    s = handleLuciferKey(s, { sequence: ';' });
    s = handleLuciferKey(s, { sequence: 'A' });
    s = handleLuciferKey(s, { sequence: 'B' });
    s = handleLuciferKey(s, { name: 'backspace', sequence: '' });
    expect(s.originalAnswer).toBe('A');
    expect(s.visible.length).toBe(1);
  });
});
