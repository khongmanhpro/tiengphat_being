import { fragmentHintGoals } from './starter-practice'

/** A cue's `hint` can be turned into a word bank only when it's a real, standalone sentence. */
export function isWordBankable(cue: { goal: string; hint: string }) {
  return !cue.hint.includes('…') && !fragmentHintGoals.has(cue.goal)
}

/**
 * Splits a French sentence into a shuffled word bank for display. Elisions (`qu'il`, `l'accès`,
 * `s'il`…) contain no whitespace so a plain split already keeps them as one token; only the
 * leading/trailing punctuation of each token (`,`, `.`, `?`, `»`…) is trimmed for display.
 */
export function buildWordBank(sentence: string): string[] {
  const words = sentence
    .split(/\s+/)
    .map(token => token.replace(/^[^\p{L}\p{N}]+/u, '').replace(/[^\p{L}\p{N}]+$/u, ''))
    .filter(Boolean)
  return shuffle(words)
}

function shuffle<T>(items: T[]): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}
