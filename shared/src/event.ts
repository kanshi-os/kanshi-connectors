export type AgentEvent = {
  source: 'openclaw' | 'moltbook' | '4claw' | 'webhook'
  ts: string
  agentId: string
  kind: 'post' | 'comment' | 'action' | 'heartbeat' | 'other'
  summary: string
  payload: Record<string, unknown>
  severity?: 'low' | 'medium' | 'high'
}
