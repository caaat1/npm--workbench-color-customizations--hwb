import assert from 'node:assert/strict'
import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { test } from 'node:test'

import { registryGenerateTarget } from '../generate/target/const.ts'

import { syncRegistryType } from './function.ts'

type SyncSeen = {
  readonly isStale: boolean
  readonly text: string
}

async function syncAndRead(options: {
  readonly isDryRun: boolean
}): Promise<SyncSeen> {
  const { isStale, pathType } = await syncRegistryType(options)
  return { isStale, text: await readFile(pathType, 'utf8') }
}

await test('the committed type matches the registry it is made from', async () => {
  const { isStale } = await syncRegistryType({ isDryRun: true })
  assert.equal(isStale, false)
})

await test('the type is written where the lint records expect it', async () => {
  const { pathType } = await syncRegistryType({ isDryRun: true })
  const root = path.join(import.meta.dirname, '../../..')
  const relative = path.relative(root, pathType).split(path.sep).join('/')
  assert.equal(relative, registryGenerateTarget)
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
