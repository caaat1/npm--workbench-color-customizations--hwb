import { compareText } from '../../text/compare/function.ts'
import type { Registry } from '../type.ts'

import type { RegistryCompare } from './type.ts'

type RegistryCompareOptions = {
  readonly after: Registry
  readonly before: Registry
}

const groupBase = '(base)'

function writeId(group: string, name: string): string {
  if (group === groupBase) {
    return name
  }
  return `${group}.${name}`
}

function listEntry(registry: Registry): ReadonlyMap<string, string> {
  return new Map(
    registry.flatMap(([group, entries]) =>
      entries.map((entry) => [
        writeId(group, entry.name),
        JSON.stringify(entry),
      ])
    )
  )
}

function listSorted(ids: readonly string[]): string[] {
  return ids.toSorted((left, right) => compareText(left, right))
}

export function compareRegistry({
  after,
  before,
}: RegistryCompareOptions): RegistryCompare {
  const old = listEntry(before)
  const next = listEntry(after)
  const ids = next.keys().toArray()
  return {
    added: listSorted(ids.filter((id) => !old.has(id))),
    changed: listSorted(
      ids.filter((id) => old.has(id) && old.get(id) !== next.get(id))
    ),
    removed: listSorted(
      old
        .keys()
        .filter((id) => !next.has(id))
        .toArray()
    ),
  }
}
