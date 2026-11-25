import { splitCall } from '../../call/split/function.ts'

type VscodeTextReadOptions = {
  readonly argument: string | undefined
  readonly localize: string
  readonly nls: readonly unknown[]
}

const argumentVoid = 'void 0'
const patternIndex = /^\d+$/v

function readLiteral(argument: string): string {
  const text: unknown = JSON.parse(argument)
  if (typeof text !== 'string') {
    throw new TypeError(`${argument} is no text`)
  }
  return text
}

function readValue(argument: string): string {
  if (argument !== '' && Number.isFinite(Number(argument))) {
    return String(Number(argument))
  }
  if (argument.startsWith('"')) {
    return readLiteral(argument)
  }
  throw new SyntaxError(`${argument} is no literal to fill a text with`)
}

function fillSlots(text: string, values: readonly string[]): string {
  let filled = text
  for (const [slot, value] of values.entries()) {
    filled = filled.replaceAll(`{${String(slot)}}`, () => value)
  }
  return filled
}

function readLocalized(
  argument: string,
  localize: string,
  nls: readonly unknown[]
): string {
  const parts = splitCall({ open: localize.length, text: argument })
  const [index = '', marker, ...values] = parts
  const text = nls.at(Number(index))
  if (
    marker !== 'null' ||
    typeof text !== 'string' ||
    !patternIndex.test(index) ||
    argument !== `${localize}(${parts.join(',')})`
  ) {
    throw new TypeError(`${argument} names no localized text`)
  }
  return fillSlots(
    text,
    values.map((value) => readValue(value))
  )
}

function readArgument({
  argument = '',
  localize,
  nls,
}: VscodeTextReadOptions): string | undefined {
  if (argument === '' || argument === argumentVoid) {
    return undefined
  }
  if (argument.startsWith('"')) {
    return readLiteral(argument)
  }
  if (argument.startsWith(`${localize}(`) && argument.endsWith(')')) {
    return readLocalized(argument, localize, nls)
  }
  throw new SyntaxError(`${argument} is no text the registry can read`)
}

export function readVscodeText(
  options: VscodeTextReadOptions
): string | undefined {
  const text = readArgument(options)?.trim()
  if (text === '') {
    return undefined
  }
  return text
}
