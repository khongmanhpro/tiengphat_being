import { describe, expect, it } from 'vitest'
import { lessonsById } from './data'
import {
  activity, addGrammarCard, addLessonCards, dayKey, finishLesson, initial, missingPrerequisites,
  nextLesson, offsetDay, reviewCard, streak, unlocked,
} from './progress'
import type { Progress } from './progress'

const bonjour = lessonsById.bonjour
const sons = lessonsById.sons
const heure = lessonsById.heure
const hotel = lessonsById.hotel

describe('reviewCard', () => {
  it('schedules an easy review forward and awards XP once', () => {
    const seeded = addLessonCards(initial, bonjour, [0])
    const id = 'bonjour:0'
    const reviewed = reviewCard(seeded, id, 5)
    const card = reviewed.cards[id]
    expect(card.ease).toBeCloseTo(2.6)
    expect(card.reps).toBe(1)
    expect(card.interval).toBe(1)
    expect(card.due).toBe(offsetDay(1))
    expect(reviewed.xp).toBe(seeded.xp + 5)
  })

  it('resets reps and keeps the card due today on a hard review', () => {
    const seeded = addLessonCards(initial, bonjour, [0])
    const id = 'bonjour:0'
    const reviewed = reviewCard(seeded, id, 2)
    const card = reviewed.cards[id]
    expect(card.reps).toBe(0)
    expect(card.interval).toBe(0)
    expect(card.due).toBe(dayKey())
  })

  it('does not award review XP twice for the same card on the same day', () => {
    const seeded = addLessonCards(initial, bonjour, [0])
    const id = 'bonjour:0'
    const first = reviewCard(seeded, id, 2)
    expect(first.xp).toBe(seeded.xp + 5)
    const second = reviewCard(first, id, 2)
    expect(second.xp).toBe(first.xp)
  })

  it('is a no-op when the card is not due yet', () => {
    const seeded = addLessonCards(initial, bonjour, [0])
    const future = { ...seeded, cards: { ...seeded.cards, 'bonjour:0': { ...seeded.cards['bonjour:0'], due: offsetDay(3) } } }
    const reviewed = reviewCard(future, 'bonjour:0', 5)
    expect(reviewed).toBe(future)
  })

  it('is a no-op for an unknown card id', () => {
    expect(reviewCard(initial, 'missing:0', 5)).toBe(initial)
  })
})

describe('finishLesson', () => {
  it('marks the lesson complete, seeds its vocab and grammar cards, and awards XP', () => {
    const finished = finishLesson(initial, bonjour)
    expect(finished.completed).toContain('bonjour')
    expect(finished.xp).toBe(initial.xp + 50)
    for (const index of bonjour.chunks.keys()) expect(finished.cards[`bonjour:${index}`]).toBeDefined()
    expect(finished.cards['bonjour:grammar']).toMatchObject({ lessonId: 'bonjour', chunk: -1, reps: 0 })
  })

  it('is idempotent on repeat completion', () => {
    const finished = finishLesson(initial, bonjour)
    const again = finishLesson(finished, bonjour)
    expect(again).toBe(finished)
  })
})

describe('addGrammarCard', () => {
  it('adds a sentinel card (chunk: -1) that never collides with a real vocab chunk id', () => {
    const seeded = addGrammarCard(initial, bonjour)
    expect(seeded.cards['bonjour:grammar']).toMatchObject({ lessonId: 'bonjour', chunk: -1, due: dayKey(), reps: 0 })
    expect(Object.keys(seeded.cards)).not.toEqual(expect.arrayContaining([`bonjour:${-1}`]))
  })

  it('is a no-op if the grammar card already exists', () => {
    const seeded = addGrammarCard(initial, bonjour)
    const again = addGrammarCard(seeded, bonjour)
    expect(again).toBe(seeded)
  })

  it('is reviewable through the normal SM-2 schedule, same as a vocab card', () => {
    const seeded = addGrammarCard(initial, bonjour)
    const reviewed = reviewCard(seeded, 'bonjour:grammar', 5)
    expect(reviewed.cards['bonjour:grammar'].reps).toBe(1)
    expect(reviewed.cards['bonjour:grammar'].due).toBe(offsetDay(1))
  })
})

describe('missingPrerequisites / unlocked', () => {
  it('leaves every lesson unlocked regardless of progress (locking is disabled)', () => {
    expect(missingPrerequisites(initial, heure)).toEqual([])
    expect(unlocked(initial, heure)).toBe(true)
    expect(unlocked(initial, hotel)).toBe(true)

    const progressed: Progress = { ...initial, completed: ['bonjour', 'sons'] }
    expect(unlocked(progressed, heure)).toBe(true)
  })

  it('a lesson already completed has no missing prerequisites', () => {
    const done: Progress = { ...initial, completed: ['bonjour'] }
    expect(missingPrerequisites(done, bonjour)).toEqual([])
  })
})

describe('nextLesson', () => {
  it('defaults to the first lesson of the starting level', () => {
    expect(nextLesson(initial).id).toBe('demarrage')
  })

  it('keeps the selected lesson while it is incomplete and unlocked', () => {
    const progressed: Progress = { ...initial, selected: 'sons', completed: ['demarrage', 'bonjour'] }
    expect(nextLesson(progressed).id).toBe('sons')
  })

  it('falls back to the next incomplete, unlocked lesson once selected is done', () => {
    const progressed: Progress = { ...initial, selected: 'bonjour', completed: ['demarrage', 'bonjour'] }
    expect(nextLesson(progressed).id).toBe('sons')
  })
})

describe('streak / activity', () => {
  it('counts consecutive active days ending today', () => {
    const data: Progress = {
      ...initial,
      days: { [dayKey()]: { seconds: 0, xp: 10 }, [offsetDay(-1)]: { seconds: 70, xp: 0 } },
    }
    expect(streak(data)).toBe(2)
  })

  it('still counts yesterday as a grace day when today has no activity yet', () => {
    const data: Progress = { ...initial, days: { [offsetDay(-1)]: { seconds: 0, xp: 5 } } }
    expect(streak(data)).toBe(1)
  })

  it('is zero once the streak is broken', () => {
    const data: Progress = { ...initial, days: { [offsetDay(-2)]: { seconds: 0, xp: 5 } } }
    expect(streak(data)).toBe(0)
  })

  it('accumulates seconds and XP within the same day', () => {
    const once = activity(initial, 30, 10)
    const twice = activity(once, 40, 5)
    expect(twice.days[dayKey()]).toEqual({ seconds: 70, xp: 15 })
    expect(twice.xp).toBe(15)
  })
})
