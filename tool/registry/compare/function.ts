import { compareText } from '../../../src/text/compare/function.ts'
import { writeRegistryId } from '../../../src/registry/id/write/function.ts'
import type { Registry } from '../../../src/registry/type.ts'

import type { RegistryCompare } from './type.ts'

type RegistryCompareOptions = {
  readonly after: Registry
  readonly before: Registry
}

function listEntry(registry: Registry): ReadonlyMap<string, string> {
  return new Map(
    registry.flatMap(([group, entries]) =>
      entries.map((entry) => [
        writeRegistryId({ group, name: entry.name }),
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
