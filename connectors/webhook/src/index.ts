import { mapEvent } from './mapEvent'
import { verifySignature } from './verify'
import { wrap } from '../../../shared/src/normalize'

export function normalize(input: unknown, sig?: string) {
  verifySignature(input, sig)
  const ev = mapEvent(input as any)
  return wrap(ev)
}

export { mapEvent }
