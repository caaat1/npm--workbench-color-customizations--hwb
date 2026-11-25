import path from 'node:path'

import { readPalette } from '../../../palette/read/function.ts'
import { compareSettings } from '../../../settings/compare/function.ts'
import { readSettingsFile } from '../../../settings/file/read/function.ts'
import { readSettings } from '../../../settings/read/function.ts'
import { writeCount } from '../../../text/count/write/function.ts'
import type { CliCommand } from '../type.ts'

type CliCommandReadOptions = {
  readonly cwd: string
  readonly palette: string
}

export async function readCliCommand({
  cwd,
  palette,
}: CliCommandReadOptions): Promise<CliCommand> {
  const colours = await readPalette(path.resolve(cwd, palette))
  const file = path.join(cwd, '.vscode', 'settings.json')
  const text = await readSettingsFile(file)
  const settings = colours.toSettings()
  return {
    compare: compareSettings({
      actual: readSettings(text),
      expected: settings,
    }),
    count: writeCount({ count: Object.keys(settings).length, noun: 'colour' }),
    file,
    settings,
    text,
  }
}
