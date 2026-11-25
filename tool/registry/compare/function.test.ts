import assert from 'node:assert/strict'
import { test } from 'node:test'

import { readRegistry } from '../read/function.ts'

import { compareRegistry } from './function.ts'

await test('IDs are compared by presence and by every field, sorted', () => {
  const before = readRegistry({
    '(base)': [{ name: 'foreground' }, { name: 'gone' }],
    tab: [
      { description: 'Old.', name: 'border' },
      { name: 'same' },
      { name: 'flag' },
    ],
  })
  const after = readRegistry({
    '(base)': [{ name: 'foreground' }, { name: 'zeta' }, { name: 'alpha' }],
    tab: [
      { description: 'New.', name: 'border' },
      { name: 'same' },
      { name: 'flag', needsTransparency: true },
    ],
  })
  assert.deepEqual(compareRegistry({ after, before }), {
    added: ['alpha', 'zeta'],
    changed: ['tab.border', 'tab.flag'],
    removed: ['gone'],
  })
})

await test('equal registries differ in nothing', () => {
  const registry = readRegistry({ group: [{ name: 'leaf' }] })
  assert.deepEqual(compareRegistry({ after: registry, before: registry }), {
    added: [],
    changed: [],
    removed: [],
  })
})
