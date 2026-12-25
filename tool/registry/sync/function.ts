import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

import { generateRegistryType } from '../generate/function.ts'
import { generateRegistryMeta } from '../generate/meta/function.ts'
import { generateRegistryTable } from '../generate/table/function.ts'
import { readRegistryMeta } from '../meta/read/function.ts'
import { readRegistry } from '../read/function.ts'

type RegistrySyncOptions = {
  readonly isDryRun: boolean
}

type RegistrySyncResult = {
  readonly isStale: boolean
  readonly pathMeta: string
  readonly pathTable: string
  readonly pathType: string
}

type RegistryText = {
  readonly meta: string
  readonly table: string
  readonly type: string
}

async function generateText(): Promise<RegistryText> {
  const pathData = path.join(import.meta.dirname, '../../../registry/data.json')
  const pathMeta = path.join(import.meta.dirname, '../../../registry/meta.json')
  const [data, meta] = await Promise.all([
    readFile(pathData, 'utf8'),
    readFile(pathMeta, 'utf8'),
  ])
  const registry = readRegistry(JSON.parse(data))
  return {
    meta: generateRegistryMeta(readRegistryMeta(JSON.parse(meta))),
    table: generateRegistryTable(registry),
    type: generateRegistryType(registry),
  }
}

export async function syncRegistryType({
  isDryRun,
}: RegistrySyncOptions): Promise<RegistrySyncResult> {
  const pathMeta = path.join(
    import.meta.dirname,
    '../../../src/registry/meta/const.ts'
  )
  const pathTable = path.join(
    import.meta.dirname,
    '../../../src/registry/const.ts'
  )
  const pathType = path.join(
    import.meta.dirname,
    '../../../src/workbench/colorCustomizations/init/type.ts'
  )
  const [expected, meta, table, type] = await Promise.all([
    generateText(),
    readFile(pathMeta, 'utf8'),
    readFile(pathTable, 'utf8'),
    readFile(pathType, 'utf8'),
  ])
  const isStale =
    meta !== expected.meta || table !== expected.table || type !== expected.type
  if (isStale && !isDryRun) {
    await Promise.all([
      writeFile(pathMeta, expected.meta),
      writeFile(pathTable, expected.table),
      writeFile(pathType, expected.type),
    ])
  }
  return { isStale, pathMeta, pathTable, pathType }
}
