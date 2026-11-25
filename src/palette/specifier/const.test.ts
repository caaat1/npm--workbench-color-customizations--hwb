import assert from 'node:assert/strict'
import { test } from 'node:test'

import packageJson from '../../../package.json' with { type: 'json' }

import { paletteSpecifier } from './const.ts'

await test('a palette imports the package by its own name', () => {
  assert.equal(paletteSpecifier, packageJson.name)
})
