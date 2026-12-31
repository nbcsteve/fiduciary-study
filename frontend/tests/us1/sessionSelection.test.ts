import { describe, expect, it } from 'vitest'
import { selectQuestionIds } from '../../src/features/study/sessionSelection'
import type { Question } from '../../src/data/types'

const questions: Question[] = [
  {
    id: 'a',
    topic: 'Duties',
    prompt: 'A',
    choices: [
      { id: 'a', text: 'First' },
      { id: 'b', text: 'Second' },
    ],
    correctChoiceId: 'a',
    explanation: 'Explanation',
  },
  {
    id: 'b',
    topic: 'Duties',
    prompt: 'B',
    choices: [
      { id: 'a', text: 'First' },
      { id: 'b', text: 'Second' },
    ],
    correctChoiceId: 'b',
    explanation: 'Explanation',
  },
]

describe('session selection', () => {
  it('selects a requested number from all questions', () => {
    expect(selectQuestionIds(questions, 'all', 1, [])).toHaveLength(1)
  })

  it('selects only previously missed questions', () => {
    const result = selectQuestionIds(
      questions,
      'missed',
      10,
      [{ questionId: 'b', attemptCount: 1, correctCount: 0, missedCount: 1, lastAnsweredAt: '' }],
    )
    expect(result).toEqual(['b'])
  })
})
