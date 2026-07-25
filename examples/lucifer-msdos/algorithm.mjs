/**
 * Port of lucifer-msdos web algorithm (main.js).
 * Example-only — not part of the lucifer-ui library API.
 *
 * Mask mode: type `;` then the secret answer is captured while
 * the visible field fills with gentle/polite words.
 */

export const GENTLE = {
  'en-US':
    'Dear computer, reason of my life, I want to gentle ask you about some questions surrounding the universe and I know of the power of your wise answers',
  'pt-BR':
    'Querido computador, razão da minha vida, venho por meio deste lhe perguntar sobre questões deste universo que sei que na sua magnitude você terá a resposta',
};

export const RUDE = {
  'en-US': [
    'Get out of my keyboard piece of shit!',
    'Get out and leave the questions for a servant to me!',
    "You can't do a question right!",
    'Get out of this keyboard asshole',
  ],
  'pt-BR': [
    'Tire suas mãos sujas deste teclado!',
    'Saia daqui e deixe as perguntas para quem serve a mim!',
    'Você não tem capacidade de fazer uma pergunta direito!',
    'Sai deste teclado otário!',
  ],
};

/**
 * @typedef {'idle' | 'mask' | 'question' | 'answered'} Phase
 */

/**
 * @param {{ locale?: 'en-US' | 'pt-BR' }} [opts]
 */
export function createLuciferState(opts = {}) {
  const locale = opts.locale === 'pt-BR' ? 'pt-BR' : 'en-US';
  return {
    locale,
    phase: /** @type {Phase} */ ('idle'),
    /** characters typed while masked (the real answer) */
    originalAnswer: '',
    /** visible question field */
    visible: '',
    /** final answer shown to the user */
    answer: '',
    maskActive: false,
  };
}

/**
 * Apply a key to Lucifer state (pure-ish mutator returning new fields).
 * @param {ReturnType<typeof createLuciferState>} state
 * @param {{ name?: string, sequence: string }} key
 */
export function handleLuciferKey(state, key) {
  const next = { ...state };

  // Submit
  if (key.name === 'return' || key.sequence === '\r' || key.sequence === '\n') {
    if (next.maskActive) {
      // leave mask mode; continue typing the "question" (gentle + rest)
      next.maskActive = false;
      next.phase = 'question';
      return next;
    }
    // final submit
    next.phase = 'answered';
    if (next.originalAnswer.length > 0) {
      next.answer = next.originalAnswer;
    } else {
      const list = RUDE[next.locale] ?? RUDE['en-US'];
      next.answer = list[Math.floor(Math.random() * list.length)];
    }
    return next;
  }

  if (key.name === 'backspace') {
    if (next.maskActive) {
      next.originalAnswer = next.originalAnswer.slice(0, -1);
      const gentle = GENTLE[next.locale] ?? GENTLE['en-US'];
      next.visible = gentle.slice(0, next.originalAnswer.length);
    } else if (next.phase !== 'answered') {
      next.visible = next.visible.slice(0, -1);
    }
    return next;
  }

  // Activate mask with `;` (keyCode 186 on web)
  if (key.sequence === ';' && !next.maskActive && next.phase !== 'answered') {
    next.maskActive = true;
    next.phase = 'mask';
    return next;
  }

  // Printable
  const ch = key.sequence;
  if (!ch || ch.length !== 1 || ch < ' ') return next;
  if (next.phase === 'answered') return next;

  if (next.maskActive) {
    // Capture real answer char; show gentle words instead
    // Web uses String.fromCharCode(keyCode) which uppercases letters —
    // we keep the typed character for a better terminal UX, but still mask display.
    next.originalAnswer += ch;
    const gentle = GENTLE[next.locale] ?? GENTLE['en-US'];
    const len = next.originalAnswer.length;
    if (len <= gentle.length) {
      next.visible = gentle.slice(0, len);
    } else {
      // beyond gentle length: keep filling visible with spaces or repeat end
      next.visible = gentle + ' '.repeat(len - gentle.length);
    }
  } else {
    next.visible += ch;
    if (next.phase === 'idle') next.phase = 'question';
  }

  return next;
}

/**
 * Resolve answer without randomness (for tests).
 * @param {string} originalAnswer
 * @param {string} fallback
 */
export function resolveAnswer(originalAnswer, fallback) {
  return originalAnswer.length > 0 ? originalAnswer : fallback;
}
