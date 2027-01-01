import type { TextSpan } from '../span/type.ts'

type TextSpliceOptions = Readonly<{
  inserted: string
  span: TextSpan
  text: string
}>

export function spliceText({
  inserted,
  span: { length, offset },
  text,
}: TextSpliceOptions): string {
  return `${text.slice(0, offset)}${inserted}${text.slice(offset + length)}`
}
