export type OpenClawPayload = {
  agent: string
  action: string
  tool?: string
  status?: 'ok' | 'error' | 'pending'
  error?: string
  ts?: string
}
