import { describe, expect, it } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import { validateQuestionSet } from '../../src/data/questionLoader'

describe('question set contract', () => {
  it('loads exactly 500 unique, valid questions', () => {
    const file = path.resolve('public/data/questions.json')
    const set = validateQuestionSet(JSON.parse(fs.readFileSync(file, 'utf8')))
    expect(set.questions).toHaveLength(500)
    expect(new Set(set.questions.map((question) => question.id)).size).toBe(500)
  })

  it('rejects a question with an unmatched correct choice', () => {
    const set = validateQuestionSet({
      version: 1,
      questions: [
        {
          id: 'test',
          topic: 'Test',
          prompt: 'Test question',
          choices: [
            { id: 'a', text: 'One' },
            { id: 'b', text: 'Two' },
          ],
          correctChoiceId: 'missing',
          explanation: 'Test explanation',
        },
      ],
    })
    expect(set.questions).toHaveLength(0)
  })

  it('provides varied prompts and answer text across the pool', () => {
    const file = path.resolve('public/data/questions.json')
    const set = validateQuestionSet(JSON.parse(fs.readFileSync(file, 'utf8')))
    const prompts = new Set(set.questions.map((question) => question.prompt))
    const answerTexts = new Set(
      set.questions.flatMap((question) => question.choices.map((choice) => choice.text)),
    )
    expect(prompts.size).toBeGreaterThan(100)
    expect(answerTexts.size).toBeGreaterThan(100)
  })
})
