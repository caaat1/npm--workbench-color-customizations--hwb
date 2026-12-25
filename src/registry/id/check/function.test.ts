import assert from 'node:assert/strict'
import { test } from 'node:test'

import { isRegistryId } from './function.ts'

await test('a colour ID is known with its group, or alone without one', () => {
  assert.equal(isRegistryId('sideBar.background'), true)
  assert.equal(isRegistryId('foreground'), true)
  assert.equal(isRegistryId('(base).foreground'), false)
  assert.equal(isRegistryId('sideBar.nothing'), false)
})
