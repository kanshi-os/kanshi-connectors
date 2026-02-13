import { AgentEvent } from './event'

export function ensureTs(ts?: string): string {
  return ts ?? new Date(0).toISOString()
}

export function wrap(events: AgentEvent[] | AgentEvent): { events: AgentEvent[] } {
  return { events: Array.isArray(events) ? events : [events] }
}
