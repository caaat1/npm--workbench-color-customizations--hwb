import assert from 'node:assert/strict'
import { test } from 'node:test'

import { writeTypescriptText } from './function.ts'

await test('a text is written in single quotes', () => {
  assert.equal(writeTypescriptText('a "b" c'), '\'a "b" c\'')
})

await test('more single quotes than double turn the quotes double', () => {
  assert.equal(writeTypescriptText("it's"), '"it\'s"')
})

await test('as many of both stay single, escaped', () => {
  assert.equal(writeTypescriptText('\'"'), String.raw`'\'"'`)
})

await test('a backslash and a line break are escaped', () => {
  assert.equal(writeTypescriptText('a\\b\nc'), String.raw`'a\\b\nc'`)
})
