import assert from 'node:assert/strict'
import { test } from 'node:test'

import { Hwb } from '../../../hwb/class.ts'

import { writeSettingsColour } from './function.ts'

const colour = Hwb.fromHex('#231833')

function writeBlock(inner: string): string {
  return `{"workbench.colorCustomizations": {${inner}}}`
}

await test('one colour changes, the comments around it stay', () => {
  const text =
    '{\n  // outer\n  "workbench.colorCustomizations": {\n    // inner\n' +
    '    "sideBar.background": "#283318ff", // beside\n' +
    '    "tab.border": "#000000ff"\n  }\n}\n'
  assert.equal(
    writeSettingsColour({ colour, id: 'sideBar.background', text }),
    text.replace('#283318ff', '#231833ff')
  )
})

await test('a colour not yet there joins the block', () => {
  const text =
    '{\n  "workbench.colorCustomizations": {\n    // inner\n' +
    '    "tab.border": "#000000ff"\n  }\n}\n'
  assert.equal(
    writeSettingsColour({ colour, id: 'titleBar.border', text }),
    text.replace(
      '"#000000ff"\n',
      '"#000000ff",\n    "titleBar.border": "#231833ff"\n'
    )
  )
})

await test('a missing block is made for the colour', () => {
  assert.equal(
    writeSettingsColour({ colour, id: 'foreground', text: '{}\n' }),
    '{\n  "workbench.colorCustomizations": {\n' +
      '    "foreground": "#231833ff"\n  }\n}\n'
  )
})

await test('the alpha is written', () => {
  assert.equal(
    writeSettingsColour({
      colour: colour.withAlpha(0.5),
      id: 'foreground',
      text: '{\n  "workbench.colorCustomizations": {"foreground": "#fff"}\n}\n',
    }),
    '{\n  "workbench.colorCustomizations": {"foreground": "#23183380"}\n}\n'
  )
})

await test('a new colour leaves the comment beside the last one there', () => {
  const text =
    '{\n  "workbench.colorCustomizations": {\n' +
    '    "tab.border": "#000000ff" // beside\n    // the end\n  }\n}\n'
  assert.equal(
    writeSettingsColour({ colour, id: 'titleBar.border', text }),
    text.replace(
      '"#000000ff" // beside\n',
      '"#000000ff", // beside\n    "titleBar.border": "#231833ff"\n'
    )
  )
})

await test('a new block leaves the comment beside the last setting', () => {
  assert.equal(
    writeSettingsColour({
      colour,
      id: 'foreground',
      text: '{\n  "editor.fontSize": 14 // size\n}\n',
    }),
    '{\n  "editor.fontSize": 14, // size\n' +
      '  "workbench.colorCustomizations": {\n' +
      '    "foreground": "#231833ff"\n  }\n}\n'
  )
})

await test('a trailing comma, tabs and CRLF are kept', () => {
  const text =
    '{\r\n\t"workbench.colorCustomizations": {\r\n' +
    '\t\t"tab.border": "#000000ff", // beside\r\n\t},\r\n}\r\n'
  assert.equal(
    writeSettingsColour({ colour, id: 'titleBar.border', text }),
    text.replace(
      'beside\r\n',
      'beside\r\n\t\t"titleBar.border": "#231833ff",\r\n'
    )
  )
})

await test('a comment running over the line is not split', () => {
  const text =
    '{\n  "workbench.colorCustomizations": {\n' +
    '    "tab.border": "#000000ff" /* one\n    two */\n  }\n}\n'
  assert.equal(
    writeSettingsColour({ colour, id: 'titleBar.border', text }),
    text.replace(
      '"#000000ff" /*',
      '"#000000ff",\n    "titleBar.border": "#231833ff" /*'
    )
  )
})

await test('a block on one line stays on one line', () => {
  assert.equal(
    writeSettingsColour({
      colour,
      id: 'titleBar.border',
      text: '{"workbench.colorCustomizations": {"tab.border": "#000000ff"}}',
    }),
    '{"workbench.colorCustomizations": ' +
      '{"tab.border": "#000000ff", "titleBar.border": "#231833ff"}}'
  )
})

await test('settings holding nothing or only a comment get the block', () => {
  const block =
    '{\n  "workbench.colorCustomizations": {\n' +
    '    "foreground": "#231833ff"\n  }\n}'
  for (const text of ['', '\n', '// mine\n']) {
    assert.equal(
      writeSettingsColour({ colour, id: 'foreground', text }),
      `${block}${text}`
    )
  }
})

await test('a new colour goes to its alphabetical place', () => {
  const text =
    '{\n  "workbench.colorCustomizations": { // mine\n    // about b\n' +
    '    "badge.background": "#000000ff", // beside b\n    // about t\n' +
    '    "tab.border": "#000000ff"\n  }\n}\n'
  assert.equal(
    writeSettingsColour({ colour, id: 'foreground', text }),
    text.replace(
      '// beside b\n',
      '// beside b\n    "foreground": "#231833ff",\n'
    )
  )
  assert.equal(
    writeSettingsColour({ colour, id: 'activityBar.border', text }),
    text.replace(
      '// mine\n',
      '// mine\n    "activityBar.border": "#231833ff",\n'
    )
  )
})

await test('colours sharing a line are joined on it in order', () => {
  const text = writeBlock('"badge.background": "#fff", "tab.border": "#000"')
  assert.equal(
    writeSettingsColour({ colour, id: 'foreground', text }),
    writeBlock(
      '"badge.background": "#fff", "foreground": "#231833ff", ' +
        '"tab.border": "#000"'
    )
  )
  assert.equal(
    writeSettingsColour({ colour, id: 'activityBar.border', text }),
    writeBlock(
      '"activityBar.border": "#231833ff", "badge.background": "#fff", ' +
        '"tab.border": "#000"'
    )
  )
})

await test('a web address does not hide an open comment', () => {
  const text =
    '{\n  "workbench.colorCustomizations": {\n' +
    '    "tab.border": "#000000ff" /* http://b\n    two */\n  }\n}\n'
  assert.equal(
    writeSettingsColour({ colour, id: 'titleBar.border', text }),
    text.replace(
      '"#000000ff" /*',
      '"#000000ff",\n    "titleBar.border": "#231833ff" /*'
    )
  )
})

await test('broken settings are refused, not rewritten', () => {
  assert.throws(
    () => writeSettingsColour({ colour, id: 'foreground', text: '{"a": }' }),
    SyntaxError
  )
  assert.throws(
    () =>
      writeSettingsColour({
        colour,
        id: 'foreground',
        text: '{"workbench.colorCustomizations": "red"}',
      }),
    TypeError
  )
})
