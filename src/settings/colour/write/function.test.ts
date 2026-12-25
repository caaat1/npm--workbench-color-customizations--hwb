import assert from 'node:assert/strict'
import { test } from 'node:test'

import { Hwb } from '../../../hwb/class.ts'

import { writeSettingsColour } from './function.ts'

const colour = Hwb.fromHex('#231833')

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
    writeSettingsColour({ colour, id: 'sideBar.background', text }),
    text.replace(
      '"#000000ff"\n',
      '"#000000ff",\n    "sideBar.background": "#231833ff"\n'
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
