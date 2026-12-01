import { act, renderHook } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { useResendCooldown } from '../lib/use-resend-cooldown'

describe('useResendCooldown', () => {
  afterEach(() => vi.useRealTimers())

  it('pauses without an email and resumes the remaining cooldown', () => {
    vi.useFakeTimers()
    const { result, rerender } = renderHook(
      ({ enabled }) => useResendCooldown(2, enabled),
      { initialProps: { enabled: false } }
    )

    act(() => vi.advanceTimersByTime(1000))
    expect(result.current.cooldown).toBe(2)

    rerender({ enabled: true })
    act(() => vi.advanceTimersByTime(1000))
    expect(result.current.cooldown).toBe(1)

    rerender({ enabled: false })
    act(() => vi.advanceTimersByTime(1000))
    expect(result.current.cooldown).toBe(1)

    rerender({ enabled: true })
    act(() => vi.advanceTimersByTime(1000))
    expect(result.current.isCoolingDown).toBe(false)
  })
})
