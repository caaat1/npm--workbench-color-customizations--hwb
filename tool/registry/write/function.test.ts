import assert from 'node:assert/strict'
import { test } from 'node:test'

import { readRegistry } from '../read/function.ts'

import { writeRegistryData } from './function.ts'

function mined(
  id: string,
  fields: Partial<Parameters<typeof writeRegistryData>[0][number]> = {}
): Parameters<typeof writeRegistryData>[0][number] {
  return {
    defaultAlpha: undefined,
    deprecationMessage: undefined,
    description: undefined,
    id,
    requiresTransparency: false,
    ...fields,
  }
}

await test('mined colours are written as groups of leaves, sorted', () => {
  const text = writeRegistryData([
    mined('tab.border', { description: 'Border.' }),
    mined('Zeta'),
    mined('alpha'),
    mined('checkbox.disabled.background', {
      defaultAlpha: '4d',
      deprecationMessage: 'Gone.',
      description: 'Box.',
      requiresTransparency: true,
    }),
    mined('tab.activeBorder'),
  ])
  assert.equal(
    text,
    `${JSON.stringify(
      {
        '(base)': [{ name: 'Zeta' }, { name: 'alpha' }],
        checkbox: [
          {
            defaultAlpha: '4d',
            deprecationMessage: 'Gone.',
            description: 'Box.',
            name: 'disabled.background',
            needsTransparency: true,
          },
        ],
        tab: [
          { name: 'activeBorder' },
          { description: 'Border.', name: 'border' },
        ],
      },
      undefined,
      2
    )}\n`
  )
})

await test('what is written reads back through the registry reader', () => {
  const text = writeRegistryData([mined('a.b', { requiresTransparency: true })])
  const registry = readRegistry(JSON.parse(text))
  assert.deepEqual(registry, [
    [
      'a',
      [
        {
          defaultAlpha: undefined,
          deprecationMessage: undefined,
          description: undefined,
          name: 'b',
          requiresTransparency: true,
        },
      ],
    ],
  ])
})
