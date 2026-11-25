import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'

import { paletteSpecifier } from '../../palette/specifier/const.ts'
import { writePalette } from '../../palette/write/function.ts'
import { readSettingsFile } from '../../settings/file/read/function.ts'
import { readSettings } from '../../settings/read/function.ts'
import { writeCount } from '../../text/count/write/function.ts'
import type { CliRun } from '../run/type.ts'

type CliInitOptions = {
  readonly cwd: string
  readonly palette: string
}

type CliInitWrite = {
  readonly isWritten: boolean
}

async function writeNew(file: string, text: string): Promise<CliInitWrite> {
  /* eslint-disable-next-line security/detect-non-literal-fs-filename --
     the developer's own palette module, named from the workspace root */
  await mkdir(path.dirname(file), { recursive: true })
  try {
    /* eslint-disable-next-line security/detect-non-literal-fs-filename --
       the developer's own palette module, named from the workspace root */
    await writeFile(file, text, { flag: 'wx' })
    return { isWritten: true }
  } catch (error) {
    if (Reflect.get(new Object(error), 'code') === 'EEXIST') {
      return { isWritten: false }
    }
    throw new Error(`${file} cannot be written`, { cause: error })
  }
}

export async function runInit({
  cwd,
  palette,
}: CliInitOptions): Promise<CliRun> {
  const settings = readSettings(
    await readSettingsFile(path.join(cwd, '.vscode', 'settings.json'))
  )
  const text = writePalette({ settings, specifier: paletteSpecifier })
  const file = path.resolve(cwd, palette)
  const { isWritten } = await writeNew(file, text)
  if (!isWritten) {
    return {
      code: 1,
      output: `${palette} already exists; init writes a new palette only\n`,
    }
  }
  const count = writeCount({
    count: Object.keys(settings).length,
    noun: 'colour',
  })
  return { code: 0, output: `${palette} written (${count})\n` }
}
