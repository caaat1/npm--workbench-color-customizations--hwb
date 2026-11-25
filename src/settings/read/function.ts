import { type ParseError, parse, printParseErrorCode } from 'jsonc-parser'

import { settingsKey } from '../key/const.ts'

function readErrors(errors: readonly Readonly<ParseError>[]): string {
  return errors
    .map(
      ({ error, offset }) =>
        `${printParseErrorCode(error)} at ${String(offset)}`
    )
    .join(', ')
}

function readObject(value: unknown, what: string): object {
  if (typeof value !== 'object' || value?.constructor !== Object) {
    throw new TypeError(`${what} is not an object`)
  }
  return value
}

function readRoot(text: string): object {
  const errors: ParseError[] = []
  const settings: unknown = parse(text, errors, { allowTrailingComma: true })
  if (errors.length > 0) {
    throw new SyntaxError(`settings.json does not parse: ${readErrors(errors)}`)
  }
  return readObject(settings, 'settings.json')
}

export function readSettings(text: string): Readonly<Record<string, unknown>> {
  const settings = readRoot(text)
  const colours: unknown = Reflect.get(settings, settingsKey)
  if (colours === undefined) {
    return {}
  }
  return Object.fromEntries(
    Object.entries(readObject(colours, `settings.json: ${settingsKey}`))
  )
}
