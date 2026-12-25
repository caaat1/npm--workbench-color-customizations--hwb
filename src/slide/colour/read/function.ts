import { expandHex } from '../../../hex/expand/function.ts'
import { Hwb } from '../../../hwb/class.ts'
import { message } from '../../../message.ts'
import { readSettingsFile } from '../../../settings/file/read/function.ts'
import { readSettings } from '../../../settings/read/function.ts'

type SlideColourReadOptions = {
  readonly file: string
  readonly id: string
}

export async function readSlideColour({
  file,
  id,
}: SlideColourReadOptions): Promise<Hwb> {
  const settings = readSettings(await readSettingsFile(file))
  const hex: unknown = Reflect.get(settings, id)
  if (typeof hex !== 'string') {
    throw new TypeError(message.error.slideColourUnset({ id }))
  }
  return Hwb.fromHex(expandHex(hex))
}
