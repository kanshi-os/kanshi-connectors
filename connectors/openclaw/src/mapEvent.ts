import { OpenClawPayload } from './types'
import { AgentEvent } from '../../../shared/src/event'
import { ensureTs } from '../../../shared/src/normalize'

export function mapEvent(input: OpenClawPayload): AgentEvent {
  const ts = ensureTs(input.ts)
  const kind = input.action ? 'action' : 'other'
  const summary = `${input.agent} ${input.action} ${input.status ?? ''}`.trim()

  return {
    source: 'openclaw',
    ts,
    agentId: input.agent,
    kind,
    summary: summary || 'openclaw event',
    payload: { ...input },
    severity: input.status === 'error' ? 'high' : 'low'
  }
}
