import { parseArgs } from 'node:util'

import { readCliCommand } from '../command/read/function.ts'
import type { CliCommand } from '../command/type.ts'
import { runInit } from '../init/function.ts'
import { runSlide } from '../slide/function.ts'
import { palettePath } from '../../palette/path/const.ts'
import { writeSettingsCompareSummary } from '../../settings/compare/summary/write/function.ts'
import type { SettingsCompare } from '../../settings/compare/type.ts'
import { writeSettingsFile } from '../../settings/file/write/function.ts'
import { writeSettings } from '../../settings/write/function.ts'

import type { CliRun } from './type.ts'

type CliRunOptions = {
  readonly argv: readonly string[]
  readonly cwd: string
}

type CliCommandRunOptions = {
  readonly command: 'check' | 'init' | 'write'
  readonly cwd: string
  readonly palette: string
}

const paletteDefault = palettePath
const slideIdDefault = 'sideBar.background'
const slidePositionalMax = 2
const usage =
  'usage: workbench-color-customizations-hwb init|write|check ' +
  '[--palette=<file>]\n' +
  '       workbench-color-customizations-hwb slide [<colour id>]\n' +
  `  the palette defaults to ${paletteDefault}\n` +
  `  the colour id defaults to ${slideIdDefault}\n`

function isDrift({ added, changed, removed }: SettingsCompare): boolean {
  return added.length + changed.length + removed.length > 0
}

function runCheck({ compare, count }: CliCommand): CliRun {
  if (!isDrift(compare)) {
    return { code: 0, output: `settings.json matches the palette (${count})\n` }
  }
  const summary = writeSettingsCompareSummary(compare)
  return {
    code: 1,
    output: `settings.json differs from the palette:\n${summary}`,
  }
}

async function runWrite(options: CliCommand): Promise<CliRun> {
  const { compare, count, file, settings, text } = options
  if (!isDrift(compare)) {
    return {
      code: 0,
      output: `settings.json already matches the palette (${count})\n`,
    }
  }

  await writeSettingsFile({ file, text: writeSettings({ settings, text }) })
  const summary = writeSettingsCompareSummary(compare)
  return { code: 0, output: `settings.json written (${count}):\n${summary}` }
}

async function runCommand({
  command,
  cwd,
  palette,
}: CliCommandRunOptions): Promise<CliRun> {
  if (command === 'init') {
    return await runInit({ cwd, palette })
  }
  const options = await readCliCommand({ cwd, palette })
  if (command === 'check') {
    return runCheck(options)
  }
  return await runWrite(options)
}

export async function runCli({ argv, cwd }: CliRunOptions): Promise<CliRun> {
  const { positionals, values } = parseArgs({
    allowPositionals: true,
    args: [...argv],
    options: { palette: { default: paletteDefault, type: 'string' } },
  })
  const [command, id = slideIdDefault] = positionals
  if (command === 'slide' && positionals.length <= slidePositionalMax) {
    return await runSlide({ cwd, id })
  }
  const isKnown =
    command === 'check' || command === 'init' || command === 'write'
  if (!isKnown || positionals.length !== 1) {
    return { code: 2, output: usage }
  }
  return await runCommand({ command, cwd, palette: values.palette })
}
