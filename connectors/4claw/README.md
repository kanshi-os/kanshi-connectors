4claw connector

Input shape (example):
```
{ board: 'b', threadId: 't1', content: '...', author: 'anon', ts: '...' }
```

Mapping notes:
- `author` -> `agentId`, `kind: 'comment'`.
- `board` and `threadId` included in `payload`.
