import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

import { generateRegistryType } from '../generate/function.ts'
import { generateRegistryTable } from '../generate/table/function.ts'
import { readRegistry } from '../read/function.ts'

type RegistrySyncOptions = {
  readonly isDryRun: boolean
}

type RegistrySyncResult = {
  readonly isStale: boolean
  readonly pathTable: string
  readonly pathType: string
}

export async function syncRegistryType({
  isDryRun,
}: RegistrySyncOptions): Promise<RegistrySyncResult> {
  const pathData = path.join(import.meta.dirname, '../../../registry/data.json')
  const pathTable = path.join(
    import.meta.dirname,
    '../../../src/workbench/colorCustomizations/registry/const.ts'
  )
  const pathType = path.join(
    import.meta.dirname,
    '../../../src/workbench/colorCustomizations/init/type.ts'
  )
  const registry = readRegistry(JSON.parse(await readFile(pathData, 'utf8')))
  const expected = {
    table: generateRegistryTable(registry),
    type: generateRegistryType(registry),
  }
  const [table, type] = await Promise.all([
    readFile(pathTable, 'utf8'),
    readFile(pathType, 'utf8'),
  ])
  const isStale = table !== expected.table || type !== expected.type
  if (isStale && !isDryRun) {
    await Promise.all([
      writeFile(pathTable, expected.table),
      writeFile(pathType, expected.type),
    ])
  }
  return { isStale, pathTable, pathType }
}
