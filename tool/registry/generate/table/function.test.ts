import assert from 'node:assert/strict'
import { test } from 'node:test'

import { readRegistry } from '../../read/function.ts'

import { generateRegistryTable } from './function.ts'

await test('every field an entry has is written, a long text on its own line', () => {
  const description = 'word '.repeat(20).trim()
  const text = generateRegistryTable(
    readRegistry({
      '(base)': [
        {
          defaultAlpha: '80',
          deprecationMessage: 'Gone.',
          description,
          name: 'some',
          needsTransparency: true,
        },
      ],
      group: [{ name: 'disabled.leaf' }],
    })
  )
  assert.equal(
    text,
    [
      "import type { Registry } from './type.ts'",
      '',
      'export const registry: Registry = [',
      '  [',
      "    '(base)',",
      '    [',
      '      {',
      "        defaultAlpha: '80',",
      "        deprecationMessage: 'Gone.',",
      '        description:',
      `          '${'word '.repeat(13)}' +`,
      `          '${'word '.repeat(7).trim()}',`,
      "        name: 'some',",
      '        requiresTransparency: true,',
      '      },',
      '    ],',
      '  ],',
      '  [',
      "    'group',",
      '    [',
      '      {',
      "        name: 'disabled.leaf',",
      '        requiresTransparency: false,',
      '      },',
      '    ],',
      '  ],',
      ']',
      '',
    ].join('\n')
  )
})
