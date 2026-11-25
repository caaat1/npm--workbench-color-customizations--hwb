import assert from 'node:assert/strict'
import { test } from 'node:test'

import { writeSettings } from './function.ts'

await test('only the colour block changes, comments and order kept', () => {
  const text =
    '{\n  // keep me\n  "editor.fontSize": 14,\n' +
    '  "workbench.colorCustomizations": {\n' +
    '    "foreground": "#ffffffff"\n  },\n  "z.last": true\n}\n'
  assert.equal(
    writeSettings({ settings: { foreground: '#000000ff' }, text }),
    text.replace('#ffffffff', '#000000ff')
  )
})

await test('a missing block is added at the end', () => {
  const text = '{\n  // keep me\n  "editor.fontSize": 14\n}\n'
  assert.equal(
    writeSettings({ settings: { 'a.b': '#000000ff' }, text }),
    '{\n  // keep me\n  "editor.fontSize": 14,\n' +
      '  "workbench.colorCustomizations": {\n' +
      '    "a.b": "#000000ff"\n  }\n}\n'
  )
})

await test('settings without a line break get LF ones', () => {
  assert.equal(
    writeSettings({ settings: { foreground: '#ffffffff' }, text: '{}' }),
    '{\n  "workbench.colorCustomizations": {\n' +
      '    "foreground": "#ffffffff"\n  }\n}'
  )
})

await test('empty settings get the block', () => {
  assert.equal(
    writeSettings({ settings: { foreground: '#ffffffff' }, text: '{}\n' }),
    '{\n  "workbench.colorCustomizations": {\n' +
      '    "foreground": "#ffffffff"\n  }\n}\n'
  )
})
