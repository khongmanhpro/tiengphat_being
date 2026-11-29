import type { Chunk, DialogueLine, Lesson, Level } from './curriculum'

type OrderEntry = [prompt: string, words: string[], line: number, feedback: string]
type DictateEntry = [line: number, feedback: string]

type Unit = {
  id: string
  level: Level
  context: string
  role: string
  dialogue: DialogueLine[]
  chunks: Chunk[]
  sounds: [title: string, tip: string, line: number, pair: [string, string]]
  grammar: [question: string, rule: string, exampleLines: [number, number], patterns: [string, string][]]
  fill: [prompt: string, options: [string, string, string], correct: 0 | 1 | 2, feedback: string]
  /** A single entry, or several — entries after the first are bonus practice (see Lesson.tsx). */
  order: OrderEntry | OrderEntry[]
  /** A single entry, or several — entries after the first are bonus practice (see Lesson.tsx). */
  dictate: DictateEntry | DictateEntry[]
  translate: [prompt: string, answer: string, feedback: string, variants?: string[]]
  mission: [prompt: string, criteria: [string, string], sample: string]
  listen: [question: string, answers: [string, string, string], correct: 0 | 1 | 2]
}

/** A single tuple's first element is never itself an array, so this tells the two shapes apart. */
function toList<T extends unknown[]>(value: T | T[]): T[] {
  return Array.isArray(value[0]) ? (value as T[]) : [value as T]
}

export function unit(lesson: Unit): Lesson {
  const { id, level, context, role, dialogue, chunks, sounds, grammar, fill, order, dictate, translate, mission, listen } = lesson
  const fr = (line: number) => dialogue[line][1]
  return {
    id, level, context, role, dialogue, chunks,
    minutes: level === 'A1' ? 7 : level === 'A2' || level === 'B1' ? 8 : 9,
    opening: fr(0), hint: fr(1),
    listen: { prompt: listen[0], options: listen[1], correct: listen[2] },
    pronunciation: { title: sounds[0], tip: sounds[1], target: fr(sounds[2]), pairs: [sounds[3]] },
    grammar: { question: grammar[0], rule: grammar[1], examples: grammar[2].map(line => [fr(line), dialogue[line][2]]), rows: grammar[3] },
    exercises: {
      fill: { prompt: fill[0], options: fill[1], answer: fill[1][fill[2]], feedback: fill[3] },
      order: toList(order).map(([prompt, words, line, feedback]) => ({ prompt, words, answer: fr(line), feedback })),
      dictate: toList(dictate).map(([line, feedback]) => ({ answer: fr(line), feedback })),
      translate: { prompt: translate[0], answer: translate[1], feedback: translate[2], variants: translate[3] },
    },
    mission: { prompt: mission[0], criteria: mission[1], sample: mission[2] },
  }
}
