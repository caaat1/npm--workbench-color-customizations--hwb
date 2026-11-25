import { expandHex } from '../../hex/expand/function.ts'
import { Hwb } from '../../hwb/class.ts'
import { compareText } from '../../text/compare/function.ts'
import { writeCount } from '../../text/count/write/function.ts'
import { writeTypescriptKey } from '../../typescript/key/write/function.ts'
import { WorkbenchColorCustomizations } from '../../workbench/colorCustomizations/class.ts'

type PaletteWriteOptions = {
  readonly settings: Readonly<Record<string, unknown>>
  readonly specifier: string
}

type PaletteColour = readonly [string, Hwb]

type PaletteGroup = readonly [string, readonly PaletteColour[]]

function readColour([id, value]: readonly [string, unknown]): PaletteColour {
  if (typeof value !== 'string') {
    throw new TypeError(`${id} is no hex colour`)
  }
  try {
    return [id, Hwb.fromHex(expandHex(value))]
  } catch (error) {
    throw new TypeError(`${id} is no hex colour: ${value}`, { cause: error })
  }
}

function readMessage(error: unknown): string {
  return String(Reflect.get(new Object(error), 'message'))
}

function readColours(
  settings: Readonly<Record<string, unknown>>
): PaletteColour[] {
  const problems: string[] = []
  const colours = Object.entries(settings).flatMap((entry) => {
    try {
      return [readColour(entry)]
    } catch (error) {
      problems.push(readMessage(error))
      return []
    }
  })
  if (problems.length > 0) {
    const count = writeCount({ count: problems.length, noun: 'colour' })
    throw new AggregateError(
      problems.map((problem) => new TypeError(problem)),
      [
        `settings.json has ${count} init cannot read:`,
        ...problems.map((problem) => `  ${problem}`),
      ].join('\n')
    )
  }
  return colours
}

function readGroup(id: string): string {
  const dot = id.indexOf('.')
  if (dot === -1) {
    return id
  }
  return id.slice(0, dot)
}

function listGroup(colours: readonly PaletteColour[]): PaletteGroup[] {
  return [...Map.groupBy(colours, ([id]) => readGroup(id))].toSorted(
    ([left], [right]) => compareText(left, right)
  )
}

function writeColour(colour: Hwb): string {
  const base =
    `new Hwb(${String(colour.hue)}, ${String(colour.whiteness)}, ` +
    `${String(colour.blackness)})`
  if (colour.alpha === 1) {
    return base
  }
  return `${base}.withAlpha(${String(colour.alpha)})`
}

function findBase([group, members]: PaletteGroup): Hwb | undefined {
  const found = members.find(([id]) => id === group)
  if (found === undefined) {
    return undefined
  }
  const [, colour] = found
  return colour
}

function listMember([group, members]: PaletteGroup): PaletteColour[] {
  return members
    .map(([id, colour]): PaletteColour => [id.slice(group.length + 1), colour])
    .toSorted(([left], [right]) => compareText(left, right))
}

function writeGroup(group: PaletteGroup): string[] {
  const [name] = group
  const base = findBase(group)
  const key = writeTypescriptKey(name)
  if (base instanceof Hwb) {
    return [`  ${key}: ${writeColour(base)},`]
  }
  return [
    `  ${key}: {`,
    ...listMember(group).map(
      ([member, colour]) =>
        `    ${writeTypescriptKey(member)}: ${writeColour(colour)},`
    ),
    '  },',
  ]
}

function readInitValue(group: PaletteGroup): object {
  const base = findBase(group)
  if (base instanceof Hwb) {
    return base
  }
  return Object.fromEntries(listMember(group))
}

export function writePalette({
  settings,
  specifier,
}: PaletteWriteOptions): string {
  const groups = listGroup(readColours(settings))
  const init = Object.fromEntries(
    groups.map((group): readonly [string, object] => {
      const [name] = group
      return [name, readInitValue(group)]
    })
  )
  Reflect.construct(WorkbenchColorCustomizations, [init])
  return [
    `import { Hwb, WorkbenchColorCustomizations } from '${specifier}'`,
    '',
    'export const colorCustomizations = new WorkbenchColorCustomizations({',
    ...groups.flatMap((group) => writeGroup(group)),
    '})',
    '',
  ].join('\n')
}
