import { registryGroupBase } from '../../../src/registry/group/base/const.ts'
import { compareText } from '../../../src/text/compare/function.ts'
import type { RegistryMined } from '../mined/type.ts'

type RegistryLeaf = Readonly<Record<string, string | true | undefined>>

const jsonIndent = 2

function splitId(id: string): readonly [string, string] {
  const dot = id.indexOf('.')
  if (dot === -1) {
    return [registryGroupBase, id]
  }
  return [id.slice(0, dot), id.slice(dot + 1)]
}

function writeFlag(isSet: boolean): true | undefined {
  if (isSet) {
    return true
  }
  return undefined
}

function writeLeaf(mined: RegistryMined, name: string): RegistryLeaf {
  return {
    defaultAlpha: mined.defaultAlpha,
    deprecationMessage: mined.deprecationMessage,
    description: mined.description,
    name,
    needsTransparency: writeFlag(mined.requiresTransparency),
  }
}

export function writeRegistryData(mined: readonly RegistryMined[]): string {
  const groups = Map.groupBy(
    mined.map((entry) => {
      const [group, name] = splitId(entry.id)
      return { group, leaf: writeLeaf(entry, name), name }
    }),
    ({ group }) => group
  )
  const data = Object.fromEntries(
    [...groups]
      .toSorted(([left], [right]) => compareText(left, right))
      .map(([group, entries]) => [
        group,
        entries
          .toSorted((left, right) => compareText(left.name, right.name))
          .map(({ leaf }) => leaf),
      ])
  )
  return `${JSON.stringify(data, undefined, jsonIndent)}\n`
}
