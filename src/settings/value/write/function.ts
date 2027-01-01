import type { SettingsLayout } from '../../layout/type.ts'

type SettingsValueWriteOptions = Readonly<{
  indent: string
  layout: SettingsLayout
  value: unknown
}>

export function writeSettingsValue({
  indent,
  layout: { eol, unit },
  value,
}: SettingsValueWriteOptions): string {
  const json = JSON.stringify(value, undefined, unit)
  return json.replaceAll('\n', () => `${eol}${indent}`)
}
