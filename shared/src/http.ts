import { HTTPError } from './errors'

export async function fetchJson(_url: string, _opts?: RequestInit): Promise<unknown> {
  // Minimal wrapper used for structure; tests should not perform external calls.
  // If called in tests, throw to avoid network access.
  throw new HTTPError(503, 'Network access disabled in tests')
}
