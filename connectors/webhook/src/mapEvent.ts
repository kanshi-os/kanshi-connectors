import { WebhookPayload } from './types'
import { AgentEvent } from '../../../shared/src/event'
import { ensureTs } from '../../../shared/src/normalize'

export function mapEvent(input: WebhookPayload): AgentEvent {
  const ts = ensureTs(input.ts as string | undefined)
  const agentId = (input.agentId as string) ?? 'webhook'
  const summary = `webhook from ${agentId}`

  return {
    source: 'webhook',
    ts,
    agentId,
    kind: 'other',
    summary,
    payload: { ...input }
  }
}
