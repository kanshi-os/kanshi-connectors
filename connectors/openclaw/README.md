OpenClaw connector

Input shape (example):
```
{ agent: 'bot-1', action: 'run', tool: 'cli', status: 'ok', ts: '2023-..' }
```

Mapping notes:
- `action` -> `kind: 'action'`
- `agent` -> `agentId`
- `status: 'error'` -> `severity: 'high'`
- Missing `ts` defaults to `new Date(0).toISOString()`
