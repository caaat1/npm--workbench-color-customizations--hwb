import assert from 'node:assert/strict'
import { test } from 'node:test'

import { findCall } from './function.ts'

await test('calls are found by name, not inside longer names', () => {
  const text = 'pe(1);ape(2);a.pe(3);$pe(4);_pe(5),pe(6)'
  const opens = findCall({ name: 'pe', text })
  assert.deepEqual(
    opens.map((open) => text.slice(open, open + 3)),
    ['(1)', '(6)']
  )
})

await test('the definition is no call', () => {
  const text = 'function pe(s,o){return r.registerColor(s,o)}x=pe("a")'
  const opens = findCall({ name: 'pe', text })
  assert.deepEqual(
    opens.map((open) => text.slice(open, open + 5)),
    ['("a")']
  )
})

await test('a call at the very start is found', () => {
  assert.deepEqual(findCall({ name: 'pe', text: 'pe()' }), [2])
  assert.deepEqual(findCall({ name: 'pe', text: 'pe()x' }), [2])
})
