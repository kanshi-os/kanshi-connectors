import { MoltbookPayload } from './types'
import { AgentEvent } from '../../../shared/src/event'
import { ensureTs } from '../../../shared/src/normalize'

export function mapEvent(input: MoltbookPayload): AgentEvent {
  const ts = ensureTs(input.ts)
  const summary = `${input.title} by ${input.author}`

  return {
    source: 'moltbook',
    ts,
    agentId: input.author,
    kind: 'post',
    summary: summary || 'moltbook post',
    payload: { ...input }
  }
}
