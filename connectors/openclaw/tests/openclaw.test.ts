import { describe, it, expect } from 'vitest'
import { mapEvent } from '../src/mapEvent'

describe('openclaw mapEvent', () => {
  it('maps core fields correctly', () => {
    const inPayload = { agent: 'bot-1', action: 'run', status: 'ok', ts: '2023-01-01T00:00:00Z' }
    const ev = mapEvent(inPayload as any)
    expect(ev.source).toBe('openclaw')
    expect(new Date(ev.ts).toISOString()).toBe(ev.ts)
    expect(ev.kind).toBe('action')
    expect(ev.summary.length).toBeGreaterThan(0)
  })
})
