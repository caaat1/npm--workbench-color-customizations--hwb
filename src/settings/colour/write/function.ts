import type { Hwb } from '../../../hwb/class.ts'
import { spliceText } from '../../../text/splice/function.ts'
import { addSettingsBlock } from '../../block/add/function.ts'
import { fillSettingsEmpty } from '../../empty/fill/function.ts'
import { settingsKey } from '../../key/const.ts'
import { findSettingsNode } from '../../node/find/function.ts'
import { addSettingsProperty } from '../../property/add/function.ts'
import { findSettingsPropertyBefore } from '../../property/before/find/function.ts'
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

function addColour({ hex, id, text }: SettingsColourAddOptions): string {
  const block = findSettingsNode(text, [settingsKey])
  if (block === undefined) {
    return addSettingsBlock({ settings: { [id]: hex }, text })
  }
  return addSettingsProperty({
    key: id,
    parent: block,
    previous: findSettingsPropertyBefore(block, id),
    text,
    value: hex,
  })
}

export function writeSettingsColour({
  colour,
  id,
  text,
}: SettingsColourWriteOptions): string {
  const filled = fillSettingsEmpty(text)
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
