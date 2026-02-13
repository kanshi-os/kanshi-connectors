Moltbook connector

Input shape (example):
```
{ postId: 'p1', title: 'Hello', content: '...', submolt: 'general', author: 'alice', ts: '...' }
```

Mapping notes:
- `postId`, `title`, `content` are kept in `payload`.
- `author` -> `agentId` and `kind: 'post'`.
