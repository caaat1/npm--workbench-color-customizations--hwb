import assert from 'node:assert/strict'
import { test } from 'node:test'

import { readRegistry } from './function.ts'

await test('a registry reads into groups of typed entries', () => {
  const registry = readRegistry({
    '(base)': [{ description: 'A border.', name: 'contrastBorder' }],
    button: [
      {
        defaultAlpha: '4D',
        deprecationMessage: 'Use another.',
        name: 'hoverBackground',
        needsTransparency: true,
      },
    ],
  })
  assert.deepEqual(
    [...registry],
    [
      [
        '(base)',
        [
          {
            defaultAlpha: undefined,
            deprecationMessage: undefined,
            description: 'A border.',
            name: 'contrastBorder',
            requiresTransparency: false,
          },
        ],
      ],
      [
        'button',
        [
          {
            defaultAlpha: '4D',
            deprecationMessage: 'Use another.',
            description: undefined,
            name: 'hoverBackground',
            requiresTransparency: true,
          },
        ],
      ],
    ]
  )
})

await test('a registry that breaks its schema is refused, with where', () => {
  const cases: readonly (readonly [unknown, string])[] = [
    [[], 'registry is not an object'],
    ['text', 'registry is not an object'],
    [JSON.parse('null'), 'registry is not an object'],
    [{ group: {} }, 'registry.group is not a list'],
    [{ group: [7] }, 'registry.group[0] is not an object'],
    [{ group: [{}] }, 'registry.group[0].name is missing'],
    [
      { group: [{ name: '' }] },
      'registry.group[0].name is not a non-empty string',
    ],
    [
      { group: [{ name: 7 }] },
      'registry.group[0].name is not a non-empty string',
    ],
    [
      { group: [{ name: 'a' }, { description: '', name: 'b' }] },
      'registry.group[1].description is not a non-empty string',
    ],
    [
      { group: [{ color: 'red', name: 'a' }] },
      'registry.group[0] has an unknown field color',
    ],
    [
      { group: [{ defaultAlpha: '4', name: 'a' }] },
      'registry.group[0].defaultAlpha 4 is not two hex digits',
    ],
    [
      { group: [{ defaultAlpha: '4DD', name: 'a' }] },
      'registry.group[0].defaultAlpha 4DD is not two hex digits',
    ],
    [
      { group: [{ defaultAlpha: 'zz', name: 'a' }] },
      'registry.group[0].defaultAlpha zz is not two hex digits',
    ],
    [
      { group: [{ name: 'a', needsTransparency: false }] },
      'registry.group[0].needsTransparency is stored only as true',
    ],
  ]
  for (const [data, message] of cases) {
    assert.throws(() => readRegistry(data), { message, name: 'TypeError' })
  }
})
