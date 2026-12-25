import type { RegistryEntry } from '../../../../src/registry/entry/type.ts'
import type { RegistryGroup } from '../../../../src/registry/group/type.ts'
import type { Registry } from '../../../../src/registry/type.ts'
import { writeTypescriptText } from '../../../../src/typescript/text/write/function.ts'
import { writeIndent } from '../indent/write/function.ts'

const joint = ' +'
const lineWidth = 80
const patternWordStart = /(?<= )(?! )/v
const depthField = 4
const depthText = 5
const header = [
  "import type { Registry } from './type.ts'",
  '',
  'export const registry: Registry = [',
]

function writePiece(piece: string): string {
  return `${writeIndent(depthText)}${writeTypescriptText(piece)}`
}

function listPiece(text: string): readonly string[] {
  let pieces: readonly string[] = []
  for (const word of text.split(patternWordStart)) {
    const last = pieces.at(-1)
    const joined = `${last ?? ''}${word}`
    const line = `${writePiece(joined)}${joint}`
    if (last === undefined || line.length > lineWidth) {
      pieces = [...pieces, word]
    } else {
      pieces = [...pieces.slice(0, -1), joined]
    }
  }
  return pieces
}

function writeField(key: string, value: string | undefined): string[] {
  if (value === undefined) {
    return []
  }
  const text = writeTypescriptText(value)
  const line = `${writeIndent(depthField)}${key}: ${text},`
  if (line.length <= lineWidth) {
    return [line]
  }
  const pieces = listPiece(value).map((piece) => writePiece(piece))
  return [`${writeIndent(depthField)}${key}:`, `${pieces.join(`${joint}\n`)},`]
}

function writeEntry(entry: RegistryEntry): string[] {
  const flag = String(entry.requiresTransparency)
  return [
    '      {',
    ...writeField('defaultAlpha', entry.defaultAlpha),
    ...writeField('deprecationMessage', entry.deprecationMessage),
    ...writeField('description', entry.description),
    ...writeField('name', entry.name),
    `${writeIndent(depthField)}requiresTransparency: ${flag},`,
    '      },',
  ]
}

function writeGroup([group, entries]: RegistryGroup): string[] {
  return [
    '  [',
    `    ${writeTypescriptText(group)},`,
    '    [',
    ...entries.flatMap((entry) => writeEntry(entry)),
    '    ],',
    '  ],',
  ]
}

export function generateRegistryTable(registry: Registry): string {
  return [
    ...header,
    ...registry.flatMap((group) => writeGroup(group)),
    ']',
    '',
  ].join('\n')
}
