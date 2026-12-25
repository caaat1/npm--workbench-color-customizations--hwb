import assert from 'node:assert/strict'
import { test } from 'node:test'

import { generateRegistryMeta } from '../../generate/meta/function.ts'

import { readRegistryMeta } from './function.ts'

const meta = {
  lastVerified: '2026-01-02',
  source: { commit: 'abc', product: 'Visual Studio Code', version: '1.0.0' },
}

await test('a full meta is read as it is and written as a module', () => {
  assert.deepEqual(readRegistryMeta(meta), meta)
  assert.equal(
    generateRegistryMeta(readRegistryMeta(meta)),
    [
      "import type { RegistryMeta } from './type.ts'",
      '',
      'export const registryMeta: RegistryMeta = {',
      "  lastVerified: '2026-01-02',",
      '  source: {',
      "    commit: 'abc',",
      "    product: 'Visual Studio Code',",
      "    version: '1.0.0',",
      '  },',
      '}',
      '',
    ].join('\n')
  )
})

await test('a missing part is named', () => {
  assert.throws(
    () => readRegistryMeta({ lastVerified: '2026-01-02' }),
    /meta\.source is not an object/v
  )
  assert.throws(
    () => readRegistryMeta({ ...meta, lastVerified: '' }),
    /meta\.lastVerified is not a non-empty string/v
  )
})
