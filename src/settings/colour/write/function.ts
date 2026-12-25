import { stripComments } from 'jsonc-parser'

import type { Hwb } from '../../../hwb/class.ts'
import { spliceText } from '../../../text/splice/function.ts'
import { settingsKey } from '../../key/const.ts'
import { findSettingsNode } from '../../node/find/function.ts'
import { addSettingsProperty } from '../../property/add/function.ts'
import { readSettings } from '../../read/function.ts'

type SettingsColourWriteOptions = {
  readonly colour: Hwb
  readonly id: string
  readonly text: string
}

type SettingsColourAddOptions = {
  readonly hex: string
  readonly id: string
  readonly text: string
}

function fillEmpty(text: string): string {
  if (stripComments(text).trim() === '') {
    return `{}${text}`
  }
  return text
}

function addColour({ hex, id, text }: SettingsColourAddOptions): string {
  const block = findSettingsNode(text, [settingsKey])
  if (block !== undefined) {
    return addSettingsProperty({ key: id, parent: block, text, value: hex })
  }
  const root = findSettingsNode(text, [])
  if (root === undefined) {
    throw new TypeError('settings.json is not an object')
  }
  const value = { [id]: hex }
  return addSettingsProperty({ key: settingsKey, parent: root, text, value })
}

export function writeSettingsColour({
  colour,
  id,
  text,
}: SettingsColourWriteOptions): string {
  const filled = fillEmpty(text)
  readSettings(filled)
  const hex = colour.toHex()
  const present = findSettingsNode(filled, [settingsKey, id])
  if (present === undefined) {
    return addColour({ hex, id, text: filled })
  }
  return spliceText({
    inserted: JSON.stringify(hex),
    span: present,
    text: filled,
  })
}
