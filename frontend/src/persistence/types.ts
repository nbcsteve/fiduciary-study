export type SessionMode = 'all' | 'missed'
export type SessionStatus = 'setup' | 'active' | 'completed' | 'abandoned'

export interface AnswerRecord {
  id: string
  sessionId: string
  questionId: string
  selectedChoiceId: string
  isCorrect: boolean
  answeredAt: string
}

export interface StudySession {
  id: string
  mode: SessionMode
  requestedLength: number
  questionIds: string[]
  currentIndex: number
  answerIds: string[]
  status: SessionStatus
}

export interface LearnerProgress {
  questionId: string
  attemptCount: number
  correctCount: number
  missedCount: number
  lastAnsweredAt: string
}

export interface StudyPreferences {
  defaultSessionLength?: number
  reducedMotion?: boolean
  themeMode?: 'light' | 'system'
}
