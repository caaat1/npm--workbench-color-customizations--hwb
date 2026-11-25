import assert from 'node:assert/strict'
import { test } from 'node:test'

import { expandHex } from './function.ts'

await test('short hex doubles each digit', () => {
  assert.equal(expandHex('#fA0'), '#ffAA00')
  assert.equal(expandHex('#fA08'), '#ffAA0088')
})

await test('any other text stays as it is', () => {
  for (const text of ['#ffaa00', '#ffaa0088', '#ff', '#fffff', 'red', 'fa0']) {
    assert.equal(expandHex(text), text)
  }
})
