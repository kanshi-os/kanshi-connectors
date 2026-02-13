import { describe, it, expect } from 'vitest'
import { mapEvent } from '../src/mapEvent'

describe('moltbook mapEvent', () => {
  it('maps basic post payload', () => {
    const inPayload = { postId: 'p1', title: 'Hello', content: 'x', author: 'alice', ts: '2023-01-01T00:00:00Z' }
    const ev = mapEvent(inPayload as any)
    expect(ev.source).toBe('moltbook')
    expect(new Date(ev.ts).toISOString()).toBe(ev.ts)
    expect(ev.kind).toBe('post')
    expect(ev.summary.length).toBeGreaterThan(0)
  })
})
