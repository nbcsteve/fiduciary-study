import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import App from '../../src/app/App'

describe('study question flow', () => {
  afterEach(() => cleanup())

  it('starts a session and presents answer choices', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        version: 1,
        questions: [{
          id: 'q1',
          topic: 'Duties',
          prompt: 'Scenario: What should a fiduciary do?',
          choices: [
            { id: 'a', text: 'Act loyally' },
            { id: 'b', text: 'Act personally' },
          ],
          correctChoiceId: 'a',
          explanation: 'Act loyally.',
        }],
      }),
    }))
    render(<App />)
    await screen.findByRole('button', { name: 'Start studying' })
    await userEvent.click(screen.getByRole('button', { name: 'Start studying' }))
    expect(await screen.findByText(/scenario/i)).toBeTruthy()
  })

  it('shows a confetti burst for a correct answer', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        version: 1,
        questions: [{
          id: 'q1',
          topic: 'Duties',
          prompt: 'Choose the loyal action.',
          choices: [
            { id: 'a', text: 'Act loyally' },
            { id: 'b', text: 'Act personally' },
          ],
          correctChoiceId: 'a',
          explanation: 'Act loyally.',
        }],
      }),
    }))

    render(<App />)
    await screen.findByRole('button', { name: 'Start studying' })
    await userEvent.click(screen.getByRole('button', { name: 'Start studying' }))
    await userEvent.click(await screen.findByRole('button', { name: 'Act loyally' }))
    await userEvent.click(screen.getByRole('button', { name: 'Check answer' }))

    expect(document.querySelector('[data-confetti-burst="true"]')).toBeTruthy()
  })
})
