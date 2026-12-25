import { readTextIndent } from '../../text/indent/read/function.ts'
import { spliceText } from '../../text/splice/function.ts'
import { addSettingsBlock } from '../block/add/function.ts'
import { fillSettingsEmpty } from '../empty/fill/function.ts'
import { settingsKey } from '../key/const.ts'
import { readSettingsLayout } from '../layout/read/function.ts'
import { findSettingsNode } from '../node/find/function.ts'
import { readSettings } from '../read/function.ts'
import { writeSettingsValue } from '../value/write/function.ts'

type SettingsWriteOptions = {
  readonly settings: Readonly<Record<string, string>>
  readonly text: string
}

export function writeSettings({
  settings,
  text,
}: SettingsWriteOptions): string {
  const filled = fillSettingsEmpty(text)
  readSettings(filled)
  const block = findSettingsNode(filled, [settingsKey])
  if (block === undefined) {
    return addSettingsBlock({ settings, text: filled })
  }
  const inserted = writeSettingsValue({
    indent: readTextIndent(filled, block.offset),
    layout: readSettingsLayout(filled),
    value: settings,
  })
  return spliceText({ inserted, span: block, text: filled })
}
