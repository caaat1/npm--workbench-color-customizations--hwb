import assert from 'node:assert/strict'
import { test } from 'node:test'

import { writeSettingsCompareSummary } from './summary/write/function.ts'
import { compareSettings } from './function.ts'

await test('settings are compared by ID and value, each list sorted', () => {
  const compare = compareSettings({
    actual: {
      'old.gone': '#000000ff',
      'tab.border': '#111111ff',
      zeta: 1,
    },
    expected: {
      alpha: '#444444ff',
      'tab.border': '#222222ff',
      'title.bar': '#333333ff',
      zeta: '#555555ff',
    },
  })
  assert.deepEqual(compare, {
    added: ['alpha', 'title.bar'],
    changed: ['tab.border', 'zeta'],
    removed: ['old.gone'],
  })
  assert.equal(
    writeSettingsCompareSummary(compare),
    'added: 2\n  alpha\n  title.bar\nchanged: 2\n  tab.border\n  zeta\n' +
      'removed: 1\n  old.gone\n'
  )
})

await test('equal settings differ in nothing', () => {
  assert.deepEqual(
    compareSettings({
      actual: { alpha: '#fff' },
      expected: { alpha: '#fff' },
    }),
    { added: [], changed: [], removed: [] }
  )
})
