import type { RegistryEntry } from '../../../src/registry/entry/type.ts'
import { registryGroupBase } from '../../../src/registry/group/base/const.ts'
import type { RegistryGroup } from '../../../src/registry/group/type.ts'
import type { Registry } from '../../../src/registry/type.ts'
import { writeTypescriptKey } from '../../../src/typescript/key/write/function.ts'

import { writeIndent } from './indent/write/function.ts'

const lineWidth = 80
const depthGroup = 1
const depthMember = 2
const patternKeywordPrefix = /^(?:class|new)[\d$A-Z_]/v
const patternSentenceEnd = /[!.?]$/v
const patternUnicode = /\bunicode\b/gv
const noteTransparency =
  'Needs transparency: an opaque value hides what lies under it.'
const noteDescriptionMissing = 'No description in VS Code.'
const disableKeywordPrefix =
  "// eslint-disable-next-line unicorn/no-keyword-prefix -- VS Code's ID"
const header = [
  "import type { Hwb } from '../../../hwb/class.ts'",
  '',
  'export type WorkbenchColorCustomizationsInit = Readonly<{',
]

function wrap(text: string, width: number): readonly string[] {
  let lines: readonly string[] = []
  for (const word of text.split(/\s+/v)) {
    const last = lines.at(-1)
    if (last === undefined || last.length + word.length >= width) {
      lines = [...lines, word]
    } else {
      lines = lines.with(lines.length - 1, `${last} ${word}`)
    }
  }
  return lines
}

function writeSentence(text: string): string {
  const trimmed = text.trim()
  const sentence =
    `${trimmed.at(0)?.toUpperCase() ?? ''}${trimmed.slice(1)}`.replaceAll(
      patternUnicode,
      'Unicode'
    )
  if (patternSentenceEnd.test(sentence)) {
    return sentence
  }
  return `${sentence}.`
}

function listDescription({
  deprecationMessage,
  description,
}: RegistryEntry): string[] {
  if (description !== undefined) {
    return [writeSentence(description)]
  }
  if (deprecationMessage !== undefined) {
    return [noteDescriptionMissing]
  }
  return []
}

function listTransparency({ requiresTransparency }: RegistryEntry): string[] {
  if (requiresTransparency) {
    return [noteTransparency]
  }
  return []
}

function listDeprecation({ deprecationMessage }: RegistryEntry): string[] {
  if (deprecationMessage === undefined) {
    return []
  }
  return [`@deprecated ${writeSentence(deprecationMessage)}`]
}

const paragraphLists = [listDescription, listTransparency, listDeprecation]

function separate(blocks: readonly (readonly string[])[]): string[] {
  return blocks.flatMap((block) => ['', ...block]).slice(1)
}

function writeJsdoc(entry: RegistryEntry, indent: string): string[] {
  const width = lineWidth - `${indent} * `.length
  const body = separate(
    paragraphLists
      .flatMap((list) => list(entry))
      .map((paragraph) => wrap(paragraph.replaceAll('*/', '*\\/'), width))
  )
  if (body.length === 0) {
    return []
  }
  return [
    `${indent}/**`,
    ...body.map((line) => `${indent} * ${line}`.trimEnd()),
    `${indent} */`,
  ]
}

function byName(left: RegistryEntry, right: RegistryEntry): number {
  return left.name.localeCompare(right.name, 'en')
}

function writeDisable({ name }: RegistryEntry, indent: string): string[] {
  if (patternKeywordPrefix.test(name)) {
    return [`${indent}${disableKeywordPrefix}`]
  }
  return []
}

function writeMembers(
  entries: readonly RegistryEntry[],
  depth: number
): string[] {
  const indent = writeIndent(depth)
  return separate(
    entries
      .toSorted(byName)
      .map((entry) => [
        ...writeJsdoc(entry, indent),
        ...writeDisable(entry, indent),
        `${indent}${writeTypescriptKey(entry.name)}?: Hwb`,
      ])
  )
}

function writeGroup([group, entries]: RegistryGroup): string[] {
  const indent = writeIndent(depthGroup)
  return [
    `${indent}${writeTypescriptKey(group)}?: Readonly<{`,
    ...writeMembers(entries, depthMember),
    `${indent}}>`,
  ]
}

function findBase(registry: Registry): readonly RegistryEntry[] {
  const base = registry.find(([group]) => group === registryGroupBase)
  if (base === undefined) {
    return []
  }
  const [, entries] = base
  return entries
}

export function generateRegistryType(registry: Registry): string {
  const groups = registry
    .filter(([group]) => group !== registryGroupBase)
    .toSorted(([left], [right]) => left.localeCompare(right, 'en'))
  const blocks = [
    writeMembers(findBase(registry), depthGroup),
    ...groups.map((group) => writeGroup(group)),
  ].filter((block) => block.length > 0)
  return [...header, ...separate(blocks), '}>', ''].join('\n')
}
