import { applyEdits, modify } from 'jsonc-parser'

import { settingsKey } from '../key/const.ts'

type SettingsWriteOptions = {
  readonly settings: Readonly<Record<string, string>>
  readonly text: string
}

const formattingOptions = { eol: '\n', insertSpaces: true, tabSize: 2 }

export function writeSettings({
  settings,
  text,
}: SettingsWriteOptions): string {
  const edits = modify(text, [settingsKey], settings, { formattingOptions })
  return applyEdits(text, edits)
}
