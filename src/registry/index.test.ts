import assert from 'node:assert/strict'
import { test } from 'node:test'

import data from '../../registry/data.json' with { type: 'json' }
import meta from '../../registry/meta.json' with { type: 'json' }

import { registry, registryMeta, writeRegistryId } from './index.ts'

await test('the entry holds every colour of the data, texts unbroken', () => {
  assert.deepEqual(
    registry.map(([group, entries]) => [
      group,
      entries.map(({ requiresTransparency, ...rest }) => {
        if (requiresTransparency) {
          return { ...rest, needsTransparency: true }
        }
        return rest
      }),
    ]),
    Object.entries(data)
  )
})

await test('the entry says which VS Code the colours come from', () => {
  assert.deepEqual(registryMeta, meta)
})

await test('a colour outside every group is its own ID', () => {
  assert.equal(
    writeRegistryId({ group: '(base)', name: 'foreground' }),
    'foreground'
  )
  assert.equal(writeRegistryId({ group: 'tab', name: 'border' }), 'tab.border')
})
