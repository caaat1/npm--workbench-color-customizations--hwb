import type { SettingsLayout } from '../../layout/type.ts'

type SettingsPropertyWriteOptions = {
  readonly indent: string
  readonly key: string
  readonly layout: SettingsLayout
  readonly value: unknown
}

export function writeSettingsProperty({
  indent,
  key,
  layout: { eol, unit },
  value,
}: SettingsPropertyWriteOptions): string {
  const json = JSON.stringify(value, undefined, unit)
  const indented = json.replaceAll('\n', () => `${eol}${indent}`)
  return `${JSON.stringify(key)}: ${indented}`
}
