import { applyEdits, modify } from 'jsonc-parser'

import type { Hwb } from '../../../hwb/class.ts'
import { settingsFormat } from '../../format/const.ts'
import { settingsKey } from '../../key/const.ts'

type SettingsColourWriteOptions = {
  readonly colour: Hwb
  readonly id: string
  readonly text: string
}

export function writeSettingsColour({
  colour,
  id,
  text,
}: SettingsColourWriteOptions): string {
  const edits = modify(text, [settingsKey, id], colour.toHex(), {
    formattingOptions: settingsFormat,
  })
  return applyEdits(text, edits)
}
