import { Hwb } from '../../hwb/class.ts'
import { compareText } from '../../text/compare/function.ts'
import { writeCount } from '../../text/count/write/function.ts'

import type { WorkbenchColorCustomizationsInit } from './init/type.ts'
import { workbenchColorCustomizationsRegistry } from './registry/const.ts'

type Colour = readonly [string, unknown]

type ColourValid = readonly [string, Hwb]

function isGroup(value: unknown): value is object {
  return typeof value === 'object' && value?.constructor === Object
}

function listColour(init: WorkbenchColorCustomizationsInit): Colour[] {
  return Object.entries(init).flatMap(([key, value]: Colour): Colour[] => {
    if (isGroup(value)) {
      return Object.entries(value).map(([name, leaf]: Colour): Colour => [
        `${key}.${name}`,
        leaf,
      ])
    }
    return [[key, value]]
  })
}

function checkColour([id, value]: Colour): string[] {
  const registry = workbenchColorCustomizationsRegistry
  if (!registry.has(id)) {
    return [`${id} is no VS Code colour`]
  }
  if (!(value instanceof Hwb)) {
    return [`${id} is no Hwb colour`]
  }
  const requiresTransparency = registry.get(id) ?? false
  if (requiresTransparency && value.alpha === 1) {
    return [`${id} needs transparency: give it an alpha below 1`]
  }
  return []
}

function isValid(colour: Colour): colour is ColourValid {
  const [, value] = colour
  return value instanceof Hwb
}

function compareId([left]: ColourValid, [right]: ColourValid): number {
  return compareText(left, right)
}

export class WorkbenchColorCustomizations {
  readonly #settings: Readonly<Record<string, string>>

  public constructor(init: WorkbenchColorCustomizationsInit) {
    const colours = listColour(init)
    const problems = colours.flatMap((colour) => checkColour(colour))
    if (problems.length > 0) {
      throw new AggregateError(
        problems.map((problem) => new TypeError(problem)),
        [
          `the colour customizations have ${writeCount({
            count: problems.length,
            noun: 'problem',
          })}:`,
          ...problems.map((problem) => `  ${problem}`),
        ].join('\n')
      )
    }
    this.#settings = Object.freeze(
      Object.fromEntries(
        colours
          .filter((colour) => isValid(colour))
          .toSorted(compareId)
          .map(([id, colour]) => [id, colour.toHex()])
      )
    )
    Object.freeze(this)
  }

  public toJSON(): Readonly<Record<string, string>> {
    return this.#settings
  }

  public toSettings(): Readonly<Record<string, string>> {
    return this.#settings
  }
}
