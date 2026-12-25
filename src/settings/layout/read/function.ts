import { settingsFormat } from '../../format/const.ts'
import type { SettingsLayout } from '../type.ts'

const eolWindows = '\r\n'
const indentFirst = /^[\t ]+(?=["\}])/mv

function readEol(text: string): string {
  if (text.includes(eolWindows)) {
    return eolWindows
  }
  return settingsFormat.eol
}

export function readSettingsLayout(text: string): SettingsLayout {
  return {
    eol: readEol(text),
    unit: indentFirst.exec(text)?.at(0) ?? ' '.repeat(settingsFormat.tabSize),
  }
}
