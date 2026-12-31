# Phase 1 Data Model

## Question

- `id`: stable unique string
- `topic`: non-empty exam topic
- `prompt`: non-empty question text
- `choices`: ordered array of at least two unique choice objects
- `correctChoiceId`: identifier matching exactly one choice
- `explanation`: non-empty teaching explanation
- `sourceReference`: optional source or exam-domain reference

Validation:

- IDs MUST be unique within the question file.
- Exactly one choice MUST be marked correct.
- Missing or malformed fields invalidate the question for study use.
- Invalid questions MUST be excluded without preventing valid questions from loading.
- The initial question set MUST contain 500 unique questions drawn from California Fiduciary
  Exam material.

## Study Session

- `id`: stable unique string
- `mode`: `all` or `missed`
- `requestedLength`: positive integer
- `questionIds`: ordered unique question IDs
- `currentIndex`: integer from zero through the session length
- `answerIds`: sequence of answer record IDs
- `status`: `setup`, `active`, `completed`, or `abandoned`

State transitions:

- `setup` -> `active`
- `active` -> `completed` after all eligible questions are answered
- `active` -> `abandoned` when the learner exits before completion

## Answer Record

- `id`: stable unique string
- `sessionId`: session identifier
- `questionId`: question identifier
- `selectedChoiceId`: submitted choice identifier
- `isCorrect`: derived from the question's correct choice
- `answeredAt`: ISO 8601 timestamp

Validation:

- The selected choice MUST belong to the associated question.
- Each question MUST have at most one submitted answer per session.

## Learner Progress

- `questionId`: question identifier
- `attemptCount`: non-negative integer
- `correctCount`: non-negative integer
- `missedCount`: non-negative integer
- `lastAnsweredAt`: ISO 8601 timestamp

Missed-question sessions MUST include questions with at least one incorrect answer.

## Study Preferences

- `defaultSessionLength`: optional positive integer
- `reducedMotion`: derived from browser preference unless explicitly overridden
- `themeMode`: supported light or system-adaptive presentation

## Relationships

- Study Session references zero or more Answer Records.
- Answer Record references one Question and one Study Session.
- Learner Progress aggregates Answer Records for a Question.
- Study Preferences belong to one local learner profile on the current browser.
