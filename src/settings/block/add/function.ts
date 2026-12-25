import { settingsKey } from '../../key/const.ts'
import { findSettingsNode } from '../../node/find/function.ts'
import { addSettingsProperty } from '../../property/add/function.ts'

type SettingsBlockAddOptions = {
  readonly settings: Readonly<Record<string, string>>
  readonly text: string
}

export function addSettingsBlock({
  settings,
  text,
}: SettingsBlockAddOptions): string {
  const parent = findSettingsNode(text, [])
  if (parent === undefined) {
    throw new TypeError('settings.json is not an object')
  }
  return addSettingsProperty({
    key: settingsKey,
    parent,
    previous: parent.children?.at(-1),
    text,
    value: settings,
  })
}
