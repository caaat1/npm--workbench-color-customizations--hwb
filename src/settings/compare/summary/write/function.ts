import type { SettingsCompare } from '../../type.ts'

function writeList(label: string, ids: readonly string[]): string[] {
  return [`${label}: ${String(ids.length)}`, ...ids.map((id) => `  ${id}`)]
}

export function writeSettingsCompareSummary({
  added,
  changed,
  removed,
}: SettingsCompare): string {
  return [
    ...writeList('added', added),
    ...writeList('changed', changed),
    ...writeList('removed', removed),
    '',
  ].join('\n')
}
