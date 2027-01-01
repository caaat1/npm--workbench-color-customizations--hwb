import type { SettingsLayout } from '../../layout/type.ts'
import { writeSettingsValue } from '../../value/write/function.ts'

type SettingsPropertyWriteOptions = Readonly<{
  indent: string
  key: string
  layout: SettingsLayout
  value: unknown
}>

export function writeSettingsProperty({
  indent,
  key,
  layout,
  value,
}: SettingsPropertyWriteOptions): string {
  const written = writeSettingsValue({ indent, layout, value })
  return `${JSON.stringify(key)}: ${written}`
}
