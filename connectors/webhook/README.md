Webhook connector

Generic JSON webhook adapter. Example input:
```
{ foo: 'bar', agentId: 'svc-1', ts: '...' }
```

Mapping notes:
- Optional `verifySignature` runs but is a local stub.
- `agentId` if present becomes `agentId` on `AgentEvent`.
