import { compareText } from '../../text/compare/function.ts'

import type { SettingsCompare } from './type.ts'

type SettingsCompareOptions = {
  readonly actual: Readonly<Record<string, unknown>>
  readonly expected: Readonly<Record<string, string>>
}

function listSorted(ids: readonly string[]): string[] {
  return ids.toSorted((left, right) => compareText(left, right))
}

export function compareSettings({
  actual,
  expected,
}: SettingsCompareOptions): SettingsCompare {
  const found = new Map(Object.entries(actual))
  const wanted = new Map(Object.entries(expected))
  const ids = wanted.keys().toArray()
  return {
    added: listSorted(ids.filter((id) => !found.has(id))),
    changed: listSorted(
      ids.filter((id) => found.has(id) && found.get(id) !== wanted.get(id))
    ),
    removed: listSorted(
      found
        .keys()
        .filter((id) => !wanted.has(id))
        .toArray()
    ),
  }
}
