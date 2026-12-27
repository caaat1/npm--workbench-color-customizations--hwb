import assert from 'node:assert/strict'
import { test } from 'node:test'

import { writePalette } from './function.ts'

function readProblems(settings: Readonly<Record<string, unknown>>): string[] {
  try {
    writePalette({ settings, specifier: 'lib' })
  } catch (error) {
    const inner: unknown = Reflect.get(new Object(error), 'errors')
    assert.ok(Array.isArray(inner))
    return inner.map((each: unknown) =>
      String(Reflect.get(new Object(each), 'message'))
    )
  }
  return assert.fail('no problem was reported')
}

await test('settings become a sorted palette module, alpha kept', () => {
  const text = writePalette({
    settings: Object.fromEntries([
      ['foreground', '#ffffff'],
      ['editorGroupHeader.tabsBorder', '#5a7239ff'],
      ['chat.findMatchBackground', '#1f281380'],
      ['checkbox.disabled.background', '#fff'],
      ['editorGroupHeader.border', '#1f2813ff'],
    ]),
    specifier: '@fibber/workbench-color-customizations-hwb',
  })
  assert.equal(
    text,
    [
      "import { Hwb, WorkbenchColorCustomizations } from '@fibber/workbench-color-customizations-hwb'",
      '',
      'export const colorCustomizations = new WorkbenchColorCustomizations({',
      '  chat: {',
      '    findMatchBackground: new Hwb(85.7, 7.45, 84.31).withAlpha(0.502),',
      '  },',
      '  checkbox: {',
      "    'disabled.background': new Hwb(0, 100, 0),",
      '  },',
      '  editorGroupHeader: {',
      '    border: new Hwb(85.7, 7.45, 84.31),',
      '    tabsBorder: new Hwb(85.3, 22.35, 55.29),',
      '  },',
      '  foreground: new Hwb(0, 100, 0),',
      '})',
      '',
    ].join('\n')
  )
})

await test('no colours give an empty palette', () => {
  assert.match(
    writePalette({ settings: {}, specifier: 'lib' }),
    /new WorkbenchColorCustomizations\(\{\n\}\)\n$/v
  )
})

await test('values init cannot read are all listed', () => {
  assert.deepEqual(
    readProblems({
      'a.b': 'red',
      foreground: 7,
      'tab.border': '#12345',
    }),
    [
      'a.b is no hex colour: red',
      'foreground is no hex colour',
      'tab.border is no hex colour: #12345',
    ]
  )
})

await test('the palette is checked as the class checks it', () => {
  assert.deepEqual(
    readProblems({
      'chat.findMatchBackground': '#1f2813ff',
      'made.up': '#ffffff',
    }),
    [
      'chat.findMatchBackground needs transparency: give it an alpha below 1',
      'made.up is no VS Code colour',
    ]
  )
})
