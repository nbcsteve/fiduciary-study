export interface Choice {
  id: string
  text: string
}

export interface Question {
  id: string
  topic: string
  prompt: string
  choices: Choice[]
  correctChoiceId: string
  explanation: string
  sourceReference?: string
}

export interface QuestionSet {
  version: number
  questions: Question[]
}
