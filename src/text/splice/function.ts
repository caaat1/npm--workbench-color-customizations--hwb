import type { TextSpan } from '../span/type.ts'

type TextSpliceOptions = {
  readonly inserted: string
  readonly span: TextSpan
  readonly text: string
}

export function spliceText({
  inserted,
  span: { length, offset },
  text,
}: TextSpliceOptions): string {
  return `${text.slice(0, offset)}${inserted}${text.slice(offset + length)}`
}
