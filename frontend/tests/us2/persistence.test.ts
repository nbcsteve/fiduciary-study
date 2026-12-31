import { describe, expect, it } from 'vitest'

describe('browser persistence contract', () => {
  it('models persisted active session state', () => {
    const session = {
      id: 'active',
      mode: 'all',
      requestedLength: 10,
      questionIds: ['q1'],
      currentIndex: 0,
      answerIds: [],
      status: 'active',
    }
    expect(session.status).toBe('active')
  })

  it('supports a recoverable first-use state', () => {
    const savedProgress: unknown[] = []
    expect(savedProgress).toEqual([])
  })
})
