import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { parseArgs } from 'node:util'

import { runInit } from '../init/function.ts'
import { readPalette } from '../../palette/read/function.ts'
import { readSettingsFile } from '../../settings/file/read/function.ts'
import { compareSettings } from '../../settings/compare/function.ts'
import { writeSettingsCompareSummary } from '../../settings/compare/summary/write/function.ts'
import type { SettingsCompare } from '../../settings/compare/type.ts'
import { readSettings } from '../../settings/read/function.ts'
import { writeSettings } from '../../settings/write/function.ts'

import type { CliRun } from './type.ts'

type CliRunOptions = {
  readonly argv: readonly string[]
  readonly cwd: string
}

type CliCommandOptions = {
  readonly compare: SettingsCompare
  readonly count: string
  readonly file: string
  readonly settings: Readonly<Record<string, string>>
  readonly text: string
}

type CliCommandReadOptions = {
  readonly cwd: string
  readonly palette: string
}

type CliCommandRunOptions = {
  readonly command: 'check' | 'init' | 'write'
  readonly cwd: string
  readonly palette: string
}

const paletteDefault = '.vscode/settings/workbench.colorCustomizations.ts'
const usage =
  'usage: hwb-workbench init|write|check [--palette=<file>]\n' +
  `  the palette defaults to ${paletteDefault}\n`

function isDrift({ added, changed, removed }: SettingsCompare): boolean {
  return added.length + changed.length + removed.length > 0
}

async function readCommandOptions({
  cwd,
  palette,
}: CliCommandReadOptions): Promise<CliCommandOptions> {
  const colours = await readPalette(path.resolve(cwd, palette))
  const file = path.join(cwd, '.vscode', 'settings.json')
  const text = await readSettingsFile(file)
  const settings = colours.toSettings()
  return {
    compare: compareSettings({
      actual: readSettings(text),
      expected: settings,
    }),
    count: `${String(Object.keys(settings).length)} colours`,
    file,
    settings,
    text,
  }
}

function runCheck({ compare, count }: CliCommandOptions): CliRun {
  if (!isDrift(compare)) {
    return { code: 0, output: `settings.json matches the palette (${count})\n` }
  }
  const summary = writeSettingsCompareSummary(compare)
  return {
    code: 1,
    output: `settings.json differs from the palette:\n${summary}`,
  }
}

async function runWrite(options: CliCommandOptions): Promise<CliRun> {
  const { compare, count, file, settings, text } = options
  if (!isDrift(compare)) {
    return {
      code: 0,
      output: `settings.json already matches the palette (${count})\n`,
    }
  }

  /* eslint-disable-next-line security/detect-non-literal-fs-filename --
     the developer's own workspace settings, found from its root */
  await mkdir(path.dirname(file), { recursive: true })

  /* eslint-disable-next-line security/detect-non-literal-fs-filename --
     the developer's own workspace settings, found from its root */
  await writeFile(file, writeSettings({ settings, text }))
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
  const options = await readCommandOptions({ cwd, palette })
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
  const [command] = positionals
  const isKnown =
    command === 'check' || command === 'init' || command === 'write'
  if (!isKnown || positionals.length !== 1) {
    return { code: 2, output: usage }
  }
  return await runCommand({ command, cwd, palette: values.palette })
}
