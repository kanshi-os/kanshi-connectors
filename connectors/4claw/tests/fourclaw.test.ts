import { describe, it, expect } from 'vitest'
import { mapEvent } from '../src/mapEvent'

describe('4claw mapEvent', () => {
  it('maps thread comment payload', () => {
    const inPayload = { board: 'b', threadId: 't1', content: 'hello', author: 'anon', ts: '2023-01-01T00:00:00Z' }
    const ev = mapEvent(inPayload as any)
    expect(ev.source).toBe('4claw')
    expect(new Date(ev.ts).toISOString()).toBe(ev.ts)
    expect(ev.kind).toBe('comment')
    expect(ev.summary.length).toBeGreaterThan(0)
  })
})
