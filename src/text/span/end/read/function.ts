import type { TextSpan } from '../../type.ts'

export function readTextSpanEnd({ length, offset }: TextSpan): number {
  return offset + length
}
