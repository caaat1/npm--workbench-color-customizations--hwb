import type { SettingsLayout } from '../../layout/type.ts'

type SettingsValueWriteOptions = {
  readonly indent: string
  readonly layout: SettingsLayout
  readonly value: unknown
}

export function writeSettingsValue({
  indent,
  layout: { eol, unit },
  value,
}: SettingsValueWriteOptions): string {
  const json = JSON.stringify(value, undefined, unit)
  return json.replaceAll('\n', () => `${eol}${indent}`)
}
