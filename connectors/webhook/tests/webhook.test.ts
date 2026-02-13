import { describe, it, expect } from 'vitest'
import { mapEvent } from '../src/mapEvent'

describe('webhook mapEvent', () => {
  it('maps generic webhook payload', () => {
    const inPayload = { foo: 'bar', agentId: 'svc-1', ts: '2023-01-01T00:00:00Z' }
    const ev = mapEvent(inPayload as any)
    expect(ev.source).toBe('webhook')
    expect(new Date(ev.ts).toISOString()).toBe(ev.ts)
    expect(ev.kind).toBe('other')
    expect(ev.summary.length).toBeGreaterThan(0)
  })
})
