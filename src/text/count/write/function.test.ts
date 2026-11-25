import assert from 'node:assert/strict'
import { test } from 'node:test'

import { writeCount } from './function.ts'

await test('one takes the singular, any other count the plural', () => {
  assert.equal(writeCount({ count: 1, noun: 'colour' }), '1 colour')
  assert.equal(writeCount({ count: 0, noun: 'colour' }), '0 colours')
  assert.equal(writeCount({ count: 18, noun: 'problem' }), '18 problems')
})
