import { applyEdits, modify } from 'jsonc-parser'

import { settingsFormat } from '../format/const.ts'
import { settingsKey } from '../key/const.ts'

type SettingsWriteOptions = {
  readonly settings: Readonly<Record<string, string>>
  readonly text: string
}

export function writeSettings({
  settings,
  text,
}: SettingsWriteOptions): string {
  const edits = modify(text, [settingsKey], settings, {
    formattingOptions: settingsFormat,
  })
  return applyEdits(text, edits)
}
