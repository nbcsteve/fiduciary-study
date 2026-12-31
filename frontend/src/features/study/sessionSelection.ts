import type { Question } from '../../data/types'
import type { LearnerProgress, SessionMode } from '../../persistence/types'

function shuffled(values: string[]) {
  const copy = [...values]
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1))
    ;[copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]]
  }
  return copy
}

export function selectQuestionIds(
  questions: Question[],
  mode: SessionMode,
  length: number,
  progress: LearnerProgress[],
) {
  const missedIds = new Set(
    progress.filter((item) => item.missedCount > 0).map((item) => item.questionId),
  )
  const eligible =
    mode === 'missed'
      ? questions.filter((question) => missedIds.has(question.id))
      : questions
  return shuffled(eligible.map((question) => question.id)).slice(0, length)
}
