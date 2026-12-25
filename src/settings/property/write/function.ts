import type { SettingsLayout } from '../../layout/type.ts'
import { writeSettingsValue } from '../../value/write/function.ts'

type SettingsPropertyWriteOptions = {
  readonly indent: string
  readonly key: string
  readonly layout: SettingsLayout
  readonly value: unknown
}

export function writeSettingsProperty({
  indent,
  key,
  layout,
  value,
}: SettingsPropertyWriteOptions): string {
  const written = writeSettingsValue({ indent, layout, value })
  return `${JSON.stringify(key)}: ${written}`
}
