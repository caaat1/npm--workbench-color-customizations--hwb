import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

import { generateRegistryType } from '../generate/function.ts'
import { readRegistry } from '../read/function.ts'

type RegistrySyncOptions = {
  readonly isDryRun: boolean
}

type RegistrySyncResult = {
  readonly isStale: boolean
  readonly pathType: string
}

export async function syncRegistryType({
  isDryRun,
}: RegistrySyncOptions): Promise<RegistrySyncResult> {
  const pathData = path.join(import.meta.dirname, '../../../registry/data.json')
  const pathType = path.join(
    import.meta.dirname,
    '../../../src/workbench/colorCustomizations/init/type.ts'
  )
  const data: unknown = JSON.parse(await readFile(pathData, 'utf8'))
  const expected = generateRegistryType(readRegistry(data))
  const isStale = (await readFile(pathType, 'utf8')) !== expected
  if (isStale && !isDryRun) {
    await writeFile(pathType, expected)
  }
  return { isStale, pathType }
}
