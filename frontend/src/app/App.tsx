import { useEffect, useMemo, useState } from 'react'
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Container,
  LinearProgress,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import PetsIcon from '@mui/icons-material/Pets'
import { CatMascot } from '../components/CatMascot'
import { loadQuestions } from '../data/questionLoader'
import type { Question } from '../data/types'
import { selectQuestionIds } from '../features/study/sessionSelection'
import { studyDb } from '../persistence/indexedDbAdapter'
import type {
  AnswerRecord,
  LearnerProgress,
  SessionMode,
  StudySession,
} from '../persistence/types'

type Screen = 'setup' | 'study' | 'summary'

export default function App() {
  const [questions, setQuestions] = useState<Question[]>([])
  const [mode, setMode] = useState<SessionMode>('all')
  const [length, setLength] = useState(10)
  const [screen, setScreen] = useState<Screen>('setup')
  const [session, setSession] = useState<StudySession | null>(null)
  const [progress, setProgress] = useState<LearnerProgress[]>([])
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null)
  const [feedback, setFeedback] = useState<boolean | null>(null)
  const [confettiBurst, setConfettiBurst] = useState(false)
  const [confettiOrigin, setConfettiOrigin] = useState({ x: 0, y: 0 })
  const [loadError, setLoadError] = useState('')
  const [storageWarning, setStorageWarning] = useState('')

  useEffect(() => {
    void (async () => {
      try {
        const set = await loadQuestions()
        setQuestions(set.questions)

        const savedProgress = (await studyDb.getAll('progress')) as LearnerProgress[]
        setProgress(savedProgress)

        const savedSession = (await studyDb.get('sessions', 'active')) as StudySession | undefined
        if (savedSession && savedSession.status === 'active') {
          setSession(savedSession)
          setScreen('study')
        }
      } catch (error) {
        setLoadError(error instanceof Error ? error.message : 'Questions could not be loaded.')
      }
    })()
  }, [])

  useEffect(() => {
    if (feedback !== true) return

    setConfettiBurst(true)
    const timeout = window.setTimeout(() => setConfettiBurst(false), 1400)
    return () => window.clearTimeout(timeout)
  }, [feedback])

  const currentQuestion = useMemo(() => {
    if (!session) return undefined
    return questions.find((question) => question.id === session.questionIds[session.currentIndex])
  }, [questions, session])

  const progressPercent = session
    ? Math.round((session.currentIndex / Math.max(session.questionIds.length, 1)) * 100)
    : 0

  async function startSession() {
    if (!questions.length) return
    const questionIds = selectQuestionIds(questions, mode, length, progress)
    if (!questionIds.length) {
      setLoadError(
        mode === 'missed'
          ? 'There are no missed questions yet. Choose all questions to begin.'
          : 'No valid questions are available.',
      )
      return
    }

    const nextSession: StudySession = {
      id: 'active',
      mode,
      requestedLength: length,
      questionIds,
      currentIndex: 0,
      answerIds: [],
      status: 'active',
    }
    setSession(nextSession)
    setSelectedChoiceId(null)
    setFeedback(null)
    setScreen('study')
    try {
      await studyDb.put('sessions', nextSession)
    } catch {
      setStorageWarning('Study progress could not be saved in this browser.')
    }
  }

  async function submitAnswer(button: HTMLButtonElement) {
    if (!session || !currentQuestion || !selectedChoiceId || feedback !== null) return
    const isCorrect = selectedChoiceId === currentQuestion.correctChoiceId
    if (isCorrect) {
      const rect = button.getBoundingClientRect()
      setConfettiOrigin({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 })
    }
    setFeedback(isCorrect)

    const answer: AnswerRecord = {
      id: `${session.id}-${session.currentIndex}-${Date.now()}`,
      sessionId: session.id,
      questionId: currentQuestion.id,
      selectedChoiceId,
      isCorrect,
      answeredAt: new Date().toISOString(),
    }

    const existing = progress.find((item) => item.questionId === currentQuestion.id)
    const nextProgress: LearnerProgress = existing
      ? {
          ...existing,
          attemptCount: existing.attemptCount + 1,
          correctCount: existing.correctCount + (isCorrect ? 1 : 0),
          missedCount: existing.missedCount + (isCorrect ? 0 : 1),
          lastAnsweredAt: answer.answeredAt,
        }
      : {
          questionId: currentQuestion.id,
          attemptCount: 1,
          correctCount: isCorrect ? 1 : 0,
          missedCount: isCorrect ? 0 : 1,
          lastAnsweredAt: answer.answeredAt,
        }

    const nextProgressList = [
      ...progress.filter((item) => item.questionId !== currentQuestion.id),
      nextProgress,
    ]
    setProgress(nextProgressList)

    const nextSession = {
      ...session,
      answerIds: [...session.answerIds, answer.id],
    }
    setSession(nextSession)

    try {
      await studyDb.put('answers', answer)
      await studyDb.put('progress', nextProgress)
      await studyDb.put('sessions', nextSession)
    } catch {
      setStorageWarning('Study progress could not be saved in this browser.')
    }
  }

  async function continueSession() {
    if (!session) return
    const nextIndex = session.currentIndex + 1
    if (nextIndex >= session.questionIds.length) {
      const completed = { ...session, currentIndex: nextIndex, status: 'completed' as const }
      setSession(completed)
      setScreen('summary')
      try {
        await studyDb.put('sessions', completed)
      } catch {
        setStorageWarning('Completion progress could not be saved.')
      }
      return
    }

    const nextSession = { ...session, currentIndex: nextIndex }
    setSession(nextSession)
    setSelectedChoiceId(null)
    setFeedback(null)
    try {
      await studyDb.put('sessions', nextSession)
    } catch {
      setStorageWarning('Study progress could not be saved in this browser.')
    }
  }

  function resetToSetup() {
    setSession(null)
    setSelectedChoiceId(null)
    setFeedback(null)
    setScreen('setup')
  }

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', py: { xs: 2, sm: 4 } }}>
      <Container maxWidth="md">
        <Stack spacing={2}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <PetsIcon color="primary" />
              <Typography variant="h5" sx={{ fontWeight: 900 }}>
                Fiduciary Paws
              </Typography>
            </Box>
            {screen !== 'setup' && (
              <Button variant="text" onClick={resetToSetup}>
                Exit
              </Button>
            )}
          </Box>

          {storageWarning && <Alert severity="warning">{storageWarning}</Alert>}
          {loadError && <Alert severity="error">{loadError}</Alert>}

          {screen === 'setup' && (
            <Card>
              <CardContent sx={{ p: { xs: 2.5, sm: 4 } }}>
                <Stack spacing={3}>
                  <CatMascot compact={false} />
                  <Box>
                    <Typography variant="h2" sx={{ fontSize: { xs: '1.8rem', sm: '2.4rem' } }}>
                      Choose your study session
                    </Typography>
                    <Typography color="text.secondary">
                      Practice with random questions or review items you have missed.
                    </Typography>
                  </Box>
                  <TextField
                    select
                    label="Question source"
                    value={mode}
                    onChange={(event) => setMode(event.target.value as SessionMode)}
                    fullWidth
                  >
                    <MenuItem value="all">Random from all questions</MenuItem>
                    <MenuItem value="missed">Random from previously missed questions</MenuItem>
                  </TextField>
                  <TextField
                    select
                    label="Session length"
                    value={length}
                    onChange={(event) => setLength(Number(event.target.value))}
                    fullWidth
                  >
                    {[5, 10, 20, 25, 50].map((option) => (
                      <MenuItem key={option} value={option}>
                        {option} questions
                      </MenuItem>
                    ))}
                  </TextField>
                  <Button
                    variant="contained"
                    size="large"
                    onClick={() => void startSession()}
                    disabled={!questions.length}
                  >
                    Start studying
                  </Button>
                </Stack>
              </CardContent>
            </Card>
          )}

          {screen === 'study' && currentQuestion && session && (
            <Card>
              <CardContent sx={{ p: { xs: 2, sm: 4 } }}>
                <Stack spacing={2.5}>
                  <LinearProgress
                    variant="determinate"
                    value={progressPercent}
                    aria-label="Study session progress"
                  />
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Typography color="primary" sx={{ fontWeight: 900 }}>
                      {currentQuestion.topic}
                    </Typography>
                    <CatMascot compact correct={feedback ?? undefined} />
                  </Box>
                  <Typography variant="h5" sx={{ lineHeight: 1.35 }}>
                    {currentQuestion.prompt}
                  </Typography>
                  <Stack spacing={1.25}>
                    {currentQuestion.choices.map((choice) => (
                      <Button
                        key={choice.id}
                        variant={
                          selectedChoiceId === choice.id ? 'contained' : 'outlined'
                        }
                        color={
                          feedback !== null && choice.id === currentQuestion.correctChoiceId
                            ? 'success'
                            : 'primary'
                        }
                        onClick={() => feedback === null && setSelectedChoiceId(choice.id)}
                        sx={{
                          justifyContent: 'flex-start',
                          px: 2,
                          py: 1.5,
                          textAlign: 'left',
                        }}
                        aria-pressed={selectedChoiceId === choice.id}
                      >
                        {choice.text}
                      </Button>
                    ))}
                  </Stack>
                  <Box sx={{ position: 'relative', alignSelf: 'flex-start' }}>
                    {feedback === null ? (
                      <Button
                        variant="contained"
                        onClick={(event) => void submitAnswer(event.currentTarget)}
                        disabled={!selectedChoiceId}
                      >
                        Check answer
                      </Button>
                    ) : (
                      <Alert severity={feedback ? 'success' : 'error'}>
                        <Typography sx={{ fontWeight: 900 }}>
                          {feedback ? 'Correct!' : 'Not quite.'}
                        </Typography>
                        <Typography>{currentQuestion.explanation}</Typography>
                      </Alert>
                    )}
                    {confettiBurst && (
                        <Box
                          aria-hidden="true"
                          data-confetti-burst="true"
                          sx={{
                            position: 'fixed',
                            left: confettiOrigin.x,
                            top: confettiOrigin.y,
                            width: 0,
                            height: 0,
                            pointerEvents: 'none',
                            '@keyframes confettiFly': {
                              '0%': { transform: 'translate(-50%, -50%) rotate(0deg)', opacity: 1 },
                              '100%': { transform: 'var(--confetti-end) rotate(540deg)', opacity: 0 },
                            },
                            '@media (prefers-reduced-motion: reduce)': {
                              '& > *': { animation: 'none', display: 'none' },
                            },
                          }}
                        >
                          {Array.from({ length: 24 }, (_, index) => {
                            const angle = (index / 24) * Math.PI * 2
                            const distance = 52 + (index % 5) * 12
                            const x = Math.cos(angle) * distance
                            const y = Math.sin(angle) * distance - 18
                            const colors = ['#7c4dff', '#36a77b', '#f6c344', '#d96b86', '#63bfe8']

                            return (
                              <Box
                                key={index}
                                sx={{
                                  position: 'absolute',
                                  left: 0,
                                  top: 0,
                                  width: index % 3 === 0 ? 7 : 5,
                                  height: index % 3 === 0 ? 11 : 7,
                                  borderRadius: index % 4 === 0 ? '50%' : '1px',
                                  bgcolor: colors[index % colors.length],
                                  '--confetti-end': `translate(${x}px, ${y}px)`,
                                  animation: `confettiFly ${900 + (index % 4) * 80}ms cubic-bezier(.16,.75,.32,1) forwards`,
                                }}
                              />
                            )
                          })}
                        </Box>
                    )}
                  </Box>
                  {feedback !== null && (
                    <Button variant="contained" onClick={() => void continueSession()}>
                      Continue
                    </Button>
                  )}
                </Stack>
              </CardContent>
            </Card>
          )}

          {screen === 'summary' && session && (
            <Card>
              <CardContent sx={{ p: { xs: 2.5, sm: 4 }, textAlign: 'center' }}>
                <Stack spacing={2.5} sx={{ alignItems: 'center' }}>
                  <CatMascot correct />
                  <Typography variant="h2" sx={{ fontSize: { xs: '2rem', sm: '2.7rem' } }}>
                    Session complete
                  </Typography>
                  <Typography>
                    You answered {session.answerIds.length} questions.
                  </Typography>
                  <Button variant="contained" onClick={resetToSetup}>
                    Choose another session
                  </Button>
                </Stack>
              </CardContent>
            </Card>
          )}
        </Stack>
      </Container>
    </Box>
  )
}
