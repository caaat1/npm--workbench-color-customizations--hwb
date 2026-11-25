import assert from 'node:assert/strict'
import { test } from 'node:test'

import { mineRegistryGit } from './function.ts'

const gitNls = { 'colors.added': ' Added files. ' }

await test('each contributed colour is read, its text from the nls file', () => {
  const gitPackage = {
    contributes: {
      colors: [
        { description: '%colors.added%', id: 'gitDecoration.added' },
        { description: 'Literal text.', id: 'git.blame.editorDecoration' },
      ],
    },
  }
  assert.deepEqual(mineRegistryGit({ gitNls, gitPackage }), [
    {
      defaultAlpha: undefined,
      deprecationMessage: undefined,
      description: 'Added files.',
      id: 'gitDecoration.added',
      requiresTransparency: false,
    },
    {
      defaultAlpha: undefined,
      deprecationMessage: undefined,
      description: 'Literal text.',
      id: 'git.blame.editorDecoration',
      requiresTransparency: false,
    },
  ])
})

await test('a package that breaks the expected shape is refused', () => {
  const cases: readonly (readonly [unknown, string])[] = [
    [[], 'git package.json is not an object'],
    [{ contributes: 1 }, 'git package.json contributes is not an object'],
    [{ contributes: {} }, 'git package.json contributes.colors is not a list'],
    [
      { contributes: { colors: [7] } },
      'git package.json contributes.colors[0] is not an object',
    ],
    [
      { contributes: { colors: [{ id: 'a' }] } },
      'git package.json contributes.colors[0].description is not a string',
    ],
    [
      { contributes: { colors: [{ description: 'x', id: 1 }] } },
      'git package.json contributes.colors[0].id is not a string',
    ],
    [
      { contributes: { colors: [{ description: '%gone%', id: 'a' }] } },
      'git package.nls.json.gone is not a string',
    ],
  ]
  for (const [gitPackage, message] of cases) {
    assert.throws(() => mineRegistryGit({ gitNls, gitPackage }), {
      message,
      name: 'TypeError',
    })
  }
})
