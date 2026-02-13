import { mapEvent } from './mapEvent'
import { wrap } from '../../../shared/src/normalize'

export function normalize(input: unknown) {
  const ev = mapEvent(input as any)
  return wrap(ev)
}

export { mapEvent }
