import { act, render, screen } from '@testing-library/react'
import { ThemeProvider } from '@mui/material'
import { describe, expect, it, vi } from 'vitest'
import { appTheme } from '../../src/theme/theme'
import { CatMascot } from '../../src/components/CatMascot'

describe('responsive mascot experience', () => {
  it('provides an accessible mascot label', () => {
    render(
      <ThemeProvider theme={appTheme}>
        <CatMascot />
      </ThemeProvider>,
    )
    expect(screen.getByLabelText(/Cat mascot says/)).toBeTruthy()
  })

  it('cycles through grooming and laying idle states', () => {
    vi.useFakeTimers()
    const { container } = render(
      <ThemeProvider theme={appTheme}>
        <CatMascot />
      </ThemeProvider>,
    )

    const mascot = container.querySelector('[data-idle-state]')
    expect(mascot?.getAttribute('data-idle-state')).toBe('breathing')

    act(() => {
      vi.advanceTimersByTime(8000)
    })
    expect(container.querySelector('[data-idle-state]')?.getAttribute('data-idle-state')).toBe('grooming')

    act(() => {
      vi.advanceTimersByTime(8000)
    })
    expect(container.querySelector('[data-idle-state]')?.getAttribute('data-idle-state')).toBe('laying')
    vi.useRealTimers()
  })

  it('shows answer reactions and returns to the idle state', () => {
    vi.useFakeTimers()
    const { container, rerender } = render(
      <ThemeProvider theme={appTheme}>
        <CatMascot />
      </ThemeProvider>,
    )

    rerender(
      <ThemeProvider theme={appTheme}>
        <CatMascot correct />
      </ThemeProvider>,
    )
    expect(container.querySelector('[data-reaction-state]')?.getAttribute('data-reaction-state')).toBe('jumping')

    act(() => {
      vi.advanceTimersByTime(8000)
    })
    expect(container.querySelector('[data-reaction-state]')?.getAttribute('data-reaction-state')).toBe('none')

    rerender(
      <ThemeProvider theme={appTheme}>
        <CatMascot correct={false} />
      </ThemeProvider>,
    )
    expect(container.querySelector('[data-reaction-state]')?.getAttribute('data-reaction-state')).toBe('crying')
    vi.useRealTimers()
  })
})
