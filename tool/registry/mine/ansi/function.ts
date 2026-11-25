import { findCall } from '../../../vscode/call/find/function.ts'
import { splitCall } from '../../../vscode/call/split/function.ts'
import type { VscodeName } from '../../../vscode/name/type.ts'
import { vscodeRegisterArgument } from '../../../vscode/register/argument/const.ts'
import type { RegistryMined } from '../../mined/type.ts'

type RegistryAnsiMineOptions = {
  readonly bundle: string
  readonly name: VscodeName
  readonly nls: readonly unknown[]
}

type AnsiLoop = {
  readonly description: string
  readonly open: number
  readonly variable: string
}

const loopPrefix = 'for(let '
const loopInfix = ' in '
const substringMarker = '.substring('
const templateSlot = '{0}'
const patternKey = /^"(?<id>[^"\\]+)":/v
const patternIndex = /^\d+$/v
const entryPreviewLength = 40

function fail(what: string): never {
  throw new SyntaxError(`the ANSI colour loop ${what}`)
}

function findLoop({ bundle, name }: RegistryAnsiMineOptions): AnsiLoop {
  const loops = findCall({ name: name.registerColor, text: bundle })
    .map((open) => ({ open, parts: splitCall({ open, text: bundle }) }))
    .filter(
      ({ parts }) =>
        !(parts.at(vscodeRegisterArgument.id) ?? '"').startsWith('"')
    )
  const [loop] = loops
  if (loop === undefined || loops.length > 1) {
    return fail(`is found ${String(loops.length)} times`)
  }
  return {
    description: loop.parts.at(vscodeRegisterArgument.description) ?? '',
    open: loop.open,
    variable: loop.parts.at(vscodeRegisterArgument.id) ?? '',
  }
}

function readTemplate(
  { name, nls }: RegistryAnsiMineOptions,
  description: string
): string {
  const { localize } = name
  const [index = ''] = splitCall({ open: localize.length, text: description })
  const template = nls.at(Number(index))
  if (
    typeof template !== 'string' ||
    !description.startsWith(`${localize}(`) ||
    !patternIndex.test(index) ||
    !template.includes(templateSlot)
  ) {
    return fail(`describes its colours with ${description}`)
  }
  return template
}

function readOffset(bundle: string, loop: AnsiLoop, header: number): number {
  const cut = bundle.lastIndexOf(substringMarker, loop.open)
  if (cut < header) {
    return fail(`over ${loop.variable} has no table or name offset`)
  }
  const [offset = ''] = splitCall({
    open: cut + substringMarker.length - 1,
    text: bundle,
  })
  if (!patternIndex.test(offset)) {
    return fail(`cuts its names at ${offset}`)
  }
  return Number(offset)
}

function readHeader(bundle: string, loop: AnsiLoop): readonly [string, number] {
  const marker = `${loopPrefix}${loop.variable}${loopInfix}`
  const start = bundle.lastIndexOf(marker, loop.open)
  if (start === -1) {
    return fail(`over ${loop.variable} has no table or name offset`)
  }
  const end = bundle.indexOf(')', start)
  const table = bundle.slice(start + marker.length, end)
  return [table, readOffset(bundle, loop, end)]
}

function readIds(bundle: string, table: string): string[] {
  const marker = `${table}={`
  const start = bundle.indexOf(marker)
  if (start === -1) {
    return fail(`table ${table} is not found`)
  }
  return splitCall({ open: start + marker.length - 1, text: bundle }).map(
    (entry) => {
      const id = patternKey.exec(entry)?.groups?.['id']
      if (id === undefined) {
        return fail(`table has an entry ${entry.slice(0, entryPreviewLength)}`)
      }
      return id
    }
  )
}

export function mineRegistryAnsi(
  options: RegistryAnsiMineOptions
): RegistryMined[] {
  const { bundle } = options
  const loop = findLoop(options)
  const template = readTemplate(options, loop.description)
  const [table, offset] = readHeader(bundle, loop)
  return readIds(bundle, table).map((id) => ({
    defaultAlpha: undefined,
    deprecationMessage: undefined,
    description: template.replace(templateSlot, () => id.slice(offset)),
    id,
    requiresTransparency: false,
  }))
}
