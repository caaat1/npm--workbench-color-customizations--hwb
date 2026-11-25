import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

import type { VscodeInstall } from '../../vscode/install/type.ts'
import { compareRegistry } from '../compare/function.ts'
import { mineRegistry } from '../mine/function.ts'
import { readRegistry } from '../read/function.ts'
import { syncRegistryType } from '../sync/function.ts'
import { writeRegistryData } from '../write/function.ts'

import type { RegistryRefresh } from './type.ts'

type RegistryRefreshOptions = {
  readonly install: VscodeInstall
  readonly isDryRun: boolean
  readonly today: string
}

const jsonIndent = 2

function writeMeta({ install, today }: RegistryRefreshOptions): string {
  const meta = {
    lastVerified: today,
    source: {
      commit: install.commit,
      product: 'Visual Studio Code',
      version: install.version,
    },
  }
  return `${JSON.stringify(meta, undefined, jsonIndent)}\n`
}

export async function refreshRegistry(
  options: RegistryRefreshOptions
): Promise<RegistryRefresh> {
  const pathData = path.join(import.meta.dirname, '../../../registry/data.json')
  const pathMeta = path.join(import.meta.dirname, '../../../registry/meta.json')
  const mined = mineRegistry(options.install)
  const text = writeRegistryData(mined)
  const before: unknown = JSON.parse(await readFile(pathData, 'utf8'))
  const compare = compareRegistry({
    after: readRegistry(JSON.parse(text)),
    before: readRegistry(before),
  })
  if (!options.isDryRun) {
    await Promise.all([
      writeFile(pathData, text),
      writeFile(pathMeta, writeMeta(options)),
    ])
    await syncRegistryType({ isDryRun: false })
  }
  return { compare, count: mined.length }
}
