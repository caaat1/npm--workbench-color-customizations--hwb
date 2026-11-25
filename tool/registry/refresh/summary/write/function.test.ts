import assert from 'node:assert/strict'
import { test } from 'node:test'

import { writeRefreshSummary } from './function.ts'

await test('the summary names the source, the count and each change', () => {
  const summary = writeRefreshSummary({
    install: { commit: '8a14f0cc1b08d531', version: '1.147.0' },
    refresh: {
      compare: { added: ['a.b', 'c'], changed: ['d'], removed: [] },
      count: 1007,
    },
  })
  assert.equal(
    summary,
    [
      'VS Code 1.147.0 (8a14f0cc): 1007 colours',
      'added: 2',
      '  a.b',
      '  c',
      'changed: 1',
      '  d',
      'removed: 0',
      '',
    ].join('\n')
  )
})
