import type { Question, QuestionSet } from './types'

export function validateQuestionSet(value: unknown): QuestionSet {
  if (!value || typeof value !== 'object') {
    throw new Error('Question data is missing.')
  }

  const set = value as Partial<QuestionSet>
  if (typeof set.version !== 'number' || !Number.isInteger(set.version) || !Array.isArray(set.questions)) {
    throw new Error('Question data uses an unsupported format.')
  }

  const ids = new Set<string>()
  const valid: Question[] = []

  for (const candidate of set.questions) {
    if (!candidate || typeof candidate !== 'object') continue
    const question = candidate as Partial<Question>
    if (
      typeof question.id !== 'string' ||
      !question.id ||
      ids.has(question.id) ||
      typeof question.topic !== 'string' ||
      !question.topic ||
      typeof question.prompt !== 'string' ||
      !question.prompt ||
      !Array.isArray(question.choices) ||
      question.choices.length < 2 ||
      typeof question.correctChoiceId !== 'string' ||
      typeof question.explanation !== 'string' ||
      !question.explanation
    ) {
      continue
    }

    const choiceIds = new Set<string>()
    let choicesValid = true
    for (const choice of question.choices) {
      if (
        !choice ||
        typeof choice.id !== 'string' ||
        !choice.id ||
        typeof choice.text !== 'string' ||
        !choice.text ||
        choiceIds.has(choice.id)
      ) {
        choicesValid = false
        break
      }
      choiceIds.add(choice.id)
    }

    if (
      choicesValid &&
      choiceIds.has(question.correctChoiceId) &&
      new Set(question.choices.map((choice) => choice.text)).size ===
        question.choices.length
    ) {
      ids.add(question.id)
      valid.push(question as Question)
    }
  }

  return { version: set.version, questions: valid }
}

export async function loadQuestions(url = './data/questions.json') {
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error(`Question data could not be loaded (${response.status}).`)
  }
  return validateQuestionSet(await response.json())
}
