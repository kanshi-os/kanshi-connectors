import { describe, it, expect } from 'vitest'
import * as openclaw from '../connectors/openclaw/src/index'
import * as moltbook from '../connectors/moltbook/src/index'
import * as fourclaw from '../connectors/4claw/src/index'
import * as webhook from '../connectors/webhook/src/index'

describe('integration: normalize across connectors', () => {
  it('normalizes one example per connector', () => {
    const o = openclaw.normalize({ agent: 'b', action: 'run', status: 'ok', ts: '2023-01-01T00:00:00Z' })
    const m = moltbook.normalize({ postId: 'p', title: 't', content: 'c', author: 'a', ts: '2023-01-01T00:00:00Z' })
    const f = fourclaw.normalize({ board: 'b', threadId: 't', content: 'c', author: 'u', ts: '2023-01-01T00:00:00Z' })
    const w = webhook.normalize({ foo: 'bar', agentId: 'svc', ts: '2023-01-01T00:00:00Z' })

    expect(o.events.length).toBeGreaterThan(0)
    expect(m.events.length).toBeGreaterThan(0)
    expect(f.events.length).toBeGreaterThan(0)
    expect(w.events.length).toBeGreaterThan(0)
  })
})
