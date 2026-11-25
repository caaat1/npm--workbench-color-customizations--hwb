import assert from 'node:assert/strict'
import { test } from 'node:test'

import { readSettings } from './function.ts'

await test('the colour block is read past comments and trailing commas', () => {
  const text =
    '{\n  // a comment\n  "editor.fontSize": 14,\n' +
    '  "workbench.colorCustomizations": {\n' +
    '    "foreground": "#ffffffff", // white\n  },\n}\n'
  assert.deepEqual(readSettings(text), { foreground: '#ffffffff' })
})

await test('settings without the block read as no colours', () => {
  assert.deepEqual(readSettings('{}'), {})
})

await test('broken settings are refused', () => {
  assert.throws(() => readSettings('{"a": }'), {
    message: /^settings\.json does not parse: ValueExpected at 6/v,
    name: 'SyntaxError',
  })
  assert.throws(() => readSettings('[]'), {
    message: 'settings.json is not an object',
    name: 'TypeError',
  })
  assert.throws(
    () => readSettings('{"workbench.colorCustomizations": "red"}'),
    {
      message: 'settings.json: workbench.colorCustomizations is not an object',
      name: 'TypeError',
    }
  )
})
