import { readTextIndent } from '../../../text/indent/read/function.ts'
import { readTextSpanEnd } from '../../../text/span/end/read/function.ts'
import type { TextSpan } from '../../../text/span/type.ts'
import { spliceText } from '../../../text/splice/function.ts'
import { findSettingsComma } from '../../comma/find/function.ts'
import { readSettingsLayout } from '../../layout/read/function.ts'
import type { SettingsObject } from '../../object/type.ts'
import { writeSettingsProperty } from '../write/function.ts'

type SettingsPropertyAddOptions = {
  readonly key: string
  readonly parent: SettingsObject
  readonly previous: TextSpan | undefined
  readonly text: string
  readonly value: unknown
}

type SettingsPropertyLineOptions = {
  readonly after: number
  readonly end: number
  readonly line: string
  readonly lineEnd: number
  readonly text: string
}

type SettingsPropertyPlaceOptions = {
  readonly after: number
  readonly lineEnd: number
  readonly text: string
}

const comma = ','
const commentOnLine = /\/\*.*?\*\/|\/\/.*/gv
const commentOpen = '/*'
const lineBreak = /\r?\n/v

function insertText(text: string, offset: number, inserted: string): string {
  return spliceText({ inserted, span: { length: 0, offset }, text })
}

function addToEmpty({
  key,
  parent,
  text,
  value,
}: SettingsPropertyAddOptions): string {
  const layout = readSettingsLayout(text)
  const outer = readTextIndent(text, parent.offset)
  const indent = `${outer}${layout.unit}`
  const property = writeSettingsProperty({ indent, key, layout, value })
  const open = parent.offset + 1
  const close = readTextSpanEnd(parent) - 1
  const offset = open + text.slice(open, close).trimEnd().length
  return spliceText({
    inserted: `${layout.eol}${indent}${property}${layout.eol}${outer}`,
    span: { length: close - offset, offset },
    text,
  })
}

function findPlace({
  after,
  lineEnd,
  text,
}: SettingsPropertyPlaceOptions): number {
  const beside = text.slice(after, lineEnd).replaceAll(commentOnLine, '')
  if (beside.includes(commentOpen)) {
    return after
  }
  return lineEnd
}

function skipComma(text: string, end: number): number {
  const found = findSettingsComma(text, end)
  if (found === undefined) {
    return end
  }
  return found + comma.length
}

function addLine({
  after,
  end,
  line,
  lineEnd,
  text,
}: SettingsPropertyLineOptions): string {
  const place = findPlace({ after, lineEnd, text })
  if (after === end) {
    return insertText(insertText(text, place, line), end, comma)
  }
  return insertText(text, place, `${line}${comma}`)
}

function readNextStart(parent: SettingsObject, { offset }: TextSpan): number {
  const next = parent.children?.find((child) => child.offset > offset)
  return next?.offset ?? readTextSpanEnd(parent)
}

function addAfter(
  previous: TextSpan,
  { key, parent, text, value }: SettingsPropertyAddOptions
): string {
  const layout = readSettingsLayout(text)
  const indent = readTextIndent(text, previous.offset)
  const property = writeSettingsProperty({ indent, key, layout, value })
  const end = readTextSpanEnd(previous)
  const after = skipComma(text, end)
  const lineEnd = after + text.slice(after).search(lineBreak)
  if (lineEnd < after || lineEnd >= readNextStart(parent, previous)) {
    return insertText(text, end, `, ${property}`)
  }
  const line = `${layout.eol}${indent}${property}`
  return addLine({ after, end, line, lineEnd, text })
}

function addFirst(
  { offset }: TextSpan,
  { key, parent, text, value }: SettingsPropertyAddOptions
): string {
  const layout = readSettingsLayout(text)
  const indent = readTextIndent(text, offset)
  const property = writeSettingsProperty({ indent, key, layout, value })
  const after = parent.offset + 1
  const lineEnd = after + text.slice(after).search(lineBreak)
  if (lineEnd < after || lineEnd >= offset) {
    return insertText(text, offset, `${property}, `)
  }
  const place = findPlace({ after, lineEnd, text })
  return insertText(text, place, `${layout.eol}${indent}${property}${comma}`)
}

export function addSettingsProperty(
  options: SettingsPropertyAddOptions
): string {
  const first = options.parent.children?.at(0)
  if (first === undefined) {
    return addToEmpty(options)
  }
  const { previous } = options
  if (previous === undefined) {
    return addFirst(first, options)
  }
  return addAfter(previous, options)
}
