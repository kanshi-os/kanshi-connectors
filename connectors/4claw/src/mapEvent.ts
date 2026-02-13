import { FourClawPayload } from './types'
import { AgentEvent } from '../../../shared/src/event'
import { ensureTs } from '../../../shared/src/normalize'

export function mapEvent(input: FourClawPayload): AgentEvent {
  const ts = ensureTs(input.ts)
  const summary = `${input.board}#${input.threadId} by ${input.author ?? 'anon'}`

  return {
    source: '4claw',
    ts,
    agentId: input.author ?? 'unknown',
    kind: 'comment',
    summary: summary || '4claw message',
    payload: { ...input }
  }
}
