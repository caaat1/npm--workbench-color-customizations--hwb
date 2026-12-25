import type { Hwb } from '../../../hwb/class.ts'
import { writeSettingsColour } from '../../../settings/colour/write/function.ts'
import { readSettingsFile } from '../../../settings/file/read/function.ts'
import { writeSettingsFile } from '../../../settings/file/write/function.ts'
import { readSettings } from '../../../settings/read/function.ts'

type SlideColourWriteOptions = {
  readonly colour: Hwb
  readonly file: string
  readonly id: string
}

function chooseFlag(text: string, next: string): 'r+' | 'w' {
  if (Buffer.byteLength(next) === Buffer.byteLength(text)) {
    return 'r+'
  }
  return 'w'
}

export async function writeSlideColour({
  colour,
  file,
  id,
}: SlideColourWriteOptions): Promise<undefined> {
  const text = await readSettingsFile(file)
  readSettings(text)
  const next = writeSettingsColour({ colour, id, text })
  if (next !== text) {
    await writeSettingsFile({ file, flag: chooseFlag(text, next), text: next })
  }
}
