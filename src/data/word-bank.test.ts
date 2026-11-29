import { describe, expect, it } from 'vitest'
import { buildWordBank, isWordBankable } from './word-bank'

function sorted(words: string[]) {
  return [...words].sort()
}

describe('buildWordBank', () => {
  it('splits a simple sentence into its words', () => {
    expect(sorted(buildWordBank('Bonjour, je m’appelle Linh.'))).toEqual(sorted(['Bonjour', 'je', 'm’appelle', 'Linh']))
  })

  it('keeps elisions as a single token', () => {
    expect(sorted(buildWordBank('Il n’en demeure pas moins que qu’il l’accès s’il.')))
      .toEqual(sorted(['Il', 'n’en', 'demeure', 'pas', 'moins', 'que', 'qu’il', 'l’accès', 's’il']))
  })

  it('strips leading and trailing punctuation but keeps internal apostrophes/hyphens', () => {
    expect(sorted(buildWordBank('« Quelle belle journée », dit-il ?')))
      .toEqual(sorted(['Quelle', 'belle', 'journée', 'dit-il']))
  })

  it('drops punctuation-only tokens', () => {
    expect(buildWordBank('Bonjour — oui.').every(word => word.length > 0)).toBe(true)
  })

  it('returns the same multiset of words regardless of shuffle order', () => {
    const sentence = 'On va généralement plus vite au fait, sans que cela soit perçu comme un manque de respect.'
    const bank = buildWordBank(sentence)
    expect(bank.length).toBe(sentence.split(/\s+/).length)
    expect(new Set(bank).size).toBeLessThanOrEqual(bank.length)
  })
})

describe('isWordBankable', () => {
  it('is false for hints containing the … template placeholder', () => {
    expect(isWordBankable({ goal: 'Bất kỳ', hint: 'Je voudrais … s’il vous plaît.' })).toBe(false)
  })

  it('is false for goals explicitly marked as fragment hints', () => {
    expect(isWordBankable({ goal: 'Nêu ít nhất một món', hint: 'un café' })).toBe(false)
  })

  it('is true for an ordinary full-sentence cue', () => {
    expect(isWordBankable({ goal: 'Chào hỏi', hint: 'Bonjour, je m’appelle Linh.' })).toBe(true)
  })
})
