import assert from 'node:assert/strict'
import { test } from 'node:test'

import { Hwb } from '../../hwb/class.ts'

import { WorkbenchColorCustomizations } from './class.ts'

const olive = new Hwb(85, 7.45, 84.31)
const white = new Hwb(0, 100, 0)

function buildLoose(init: unknown): WorkbenchColorCustomizations {
  const built: unknown = Reflect.construct(WorkbenchColorCustomizations, [init])
  assert.ok(built instanceof WorkbenchColorCustomizations)
  return built
}

function readMessages(error: unknown): string[] {
  const inner: unknown = Reflect.get(new Object(error), 'errors')
  assert.ok(Array.isArray(inner))
  return inner.map((each: unknown) =>
    String(Reflect.get(new Object(each), 'message'))
  )
}

function readProblems(init: unknown): string[] {
  try {
    buildLoose(init)
  } catch (error) {
    return readMessages(error)
  }
  return assert.fail('no problem was reported')
}

await test('groups and base IDs project to sorted dotted hex', () => {
  const palette = buildLoose(
    Object.fromEntries([
      ['titleBar', { activeBackground: olive, activeForeground: white }],
      ['editorGroupHeader', { border: olive }],
      ['foreground', white],
    ])
  )
  assert.deepEqual(Object.entries(palette.toSettings()), [
    ['editorGroupHeader.border', '#1f2813ff'],
    ['foreground', '#ffffffff'],
    ['titleBar.activeBackground', '#1f2813ff'],
    ['titleBar.activeForeground', '#ffffffff'],
  ])
})

await test('JSON.stringify gives the same settings', () => {
  const palette = new WorkbenchColorCustomizations({ foreground: white })
  assert.equal(JSON.stringify(palette), '{"foreground":"#ffffffff"}')
  assert.equal(palette.toJSON(), palette.toSettings())
})

await test('the palette and its settings cannot be changed', () => {
  const palette = new WorkbenchColorCustomizations({ foreground: white })
  assert.ok(Object.isFrozen(palette))
  assert.equal(Reflect.set(palette.toSettings(), 'foreground', '#000'), false)
})

await test('a colour that needs transparency takes an alpha below 1', () => {
  const palette = new WorkbenchColorCustomizations({
    chat: { findMatchBackground: olive.withAlpha(0.5) },
  })
  assert.deepEqual(palette.toSettings(), {
    'chat.findMatchBackground': '#1f281380',
  })
  assert.deepEqual(readProblems({ chat: { findMatchBackground: olive } }), [
    'chat.findMatchBackground needs transparency: give it an alpha below 1',
  ])
})

await test('every problem is listed in one error', () => {
  const init = {
    activityBar: 'red',
    foreground: '#fff',
    madeUp: { colour: olive },
    tab: { border: olive, nonsense: olive },
  }
  assert.deepEqual(readProblems(init), [
    'activityBar is no VS Code colour',
    'foreground is no Hwb colour',
    'madeUp.colour is no VS Code colour',
    'tab.nonsense is no VS Code colour',
  ])
  assert.throws(() => buildLoose(init), {
    message: [
      'the colour customizations have 4 problems:',
      '  activityBar is no VS Code colour',
      '  foreground is no Hwb colour',
      '  madeUp.colour is no VS Code colour',
      '  tab.nonsense is no VS Code colour',
    ].join('\n'),
    name: 'AggregateError',
  })
})

await test('names inherited from Object are no colours', () => {
  assert.deepEqual(readProblems({ constructor: olive, toString: olive }), [
    'constructor is no VS Code colour',
    'toString is no VS Code colour',
  ])
})

await test('an empty palette gives empty settings', () => {
  const palette = new WorkbenchColorCustomizations({})
  assert.deepEqual(palette.toSettings(), {})
})
