import assert from 'node:assert/strict'
import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { test } from 'node:test'

import { registryGenerateTarget } from '../generate/target/const.ts'

import { syncRegistryType } from './function.ts'

type SyncSeen = Readonly<{
  isStale: boolean
  text: string
}>

async function syncAndRead(
  options: Readonly<{
    isDryRun: boolean
  }>
): Promise<SyncSeen> {
  const { isStale, pathType } = await syncRegistryType(options)
  return { isStale, text: await readFile(pathType, 'utf8') }
}

await test('the committed type matches the registry it is made from', async () => {
  const { isStale } = await syncRegistryType({ isDryRun: true })
  assert.equal(isStale, false)
})

await test('the files are written where the lint records expect them', async () => {
  const { pathMeta, pathTable, pathType } = await syncRegistryType({
    isDryRun: true,
  })
  const root = path.join(import.meta.dirname, '../../..')
  function readRelative(file: string): string {
    return path.relative(root, file).split(path.sep).join('/')
  }
  assert.deepEqual(
    {
      meta: readRelative(pathMeta),
      table: readRelative(pathTable),
      type: readRelative(pathType),
    },
    registryGenerateTarget
  )
})

await test('a stale table is reported and rewritten too', async () => {
  const { pathTable } = await syncRegistryType({ isDryRun: true })
  const original = await readFile(pathTable, 'utf8')
  try {
    await writeFile(pathTable, `${original}// stale\n`)
    const { isStale } = await syncRegistryType({ isDryRun: false })
    assert.equal(isStale, true)
    assert.equal(await readFile(pathTable, 'utf8'), original)
  } finally {
    await writeFile(pathTable, original)
  }
})

await test('a stale type is reported, and rewritten unless dry', async () => {
  const { pathType } = await syncRegistryType({ isDryRun: true })
  const original = await readFile(pathType, 'utf8')
  const stale = `${original}// stale\n`
  try {
    await writeFile(pathType, stale)
    assert.deepEqual(await syncAndRead({ isDryRun: true }), {
      isStale: true,
      text: stale,
    })
    assert.deepEqual(await syncAndRead({ isDryRun: false }), {
      isStale: true,
      text: original,
    })
  } finally {
    await writeFile(pathType, original)
  }
})
