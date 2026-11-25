import assert from 'node:assert/strict'
import { test } from 'node:test'

import { readRegistry } from '../read/function.ts'

import { generateRegistryType } from './function.ts'

const header = [
  "import type { Hwb } from '../../../hwb/class.ts'",
  '',
  'export type WorkbenchColorCustomizationsInit = {',
]
const footer = ['}', '']

function generateBody(data: unknown): string[] {
  const lines = generateRegistryType(readRegistry(data)).split('\n')
  assert.deepEqual(lines.slice(0, header.length), header)
  assert.deepEqual(lines.slice(-footer.length), footer)
  return lines.slice(header.length, -footer.length)
}

await test('base IDs come first, then groups, each sorted', () => {
  const body = generateBody(
    Object.fromEntries([
      ['button', [{ name: 'foreground' }, { name: 'background' }]],
      ['(base)', [{ name: 'zeta' }, { name: 'alpha' }]],
      ['activityBar', [{ name: 'border' }]],
    ])
  )
  assert.deepEqual(body, [
    '  readonly alpha?: Hwb',
    '',
    '  readonly zeta?: Hwb',
    '',
    '  readonly activityBar?: {',
    '    readonly border?: Hwb',
    '  }',
    '',
    '  readonly button?: {',
    '    readonly background?: Hwb',
    '',
    '    readonly foreground?: Hwb',
    '  }',
  ])
})

await test('a key that is no identifier is quoted', () => {
  const body = generateBody({ checkbox: [{ name: 'disabled.background' }] })
  assert.ok(body.includes("    readonly 'disabled.background'?: Hwb"))
})

await test('the transparency note and the deprecation follow the text', () => {
  const body = generateBody({
    '(base)': [
      {
        deprecationMessage: 'Use other instead.',
        description: 'Some colour.',
        name: 'some',
        needsTransparency: true,
      },
    ],
  })
  assert.deepEqual(body, [
    '  /**',
    '   * Some colour.',
    '   *',
    '   * Needs transparency: an opaque value hides what lies under it.',
    '   *',
    '   * @deprecated Use other instead.',
    '   */',
    '  readonly some?: Hwb',
  ])
})

await test('a long text wraps at 80 columns, a comment end is escaped', () => {
  const description = `${'word '.repeat(30)}ends */ here`
  const body = generateBody({ group: [{ description, name: 'leaf' }] })
  const text = body.slice(2, -3)
  assert.ok(text.length > 1)
  for (const line of body) {
    assert.ok(line.length <= 80, line)
  }
  assert.equal(text.at(-1)?.endsWith('ends *\\/ here.'), true)
  assert.equal(body.filter((line) => line.includes('*/')).length, 1)
})

await test('whitespace runs and padding collapse to single spaces', () => {
  const body = generateBody({
    '(base)': [{ description: '  Some \n colour,  padded. ', name: 'some' }],
  })
  assert.deepEqual(body, [
    '  /**',
    '   * Some colour, padded.',
    '   */',
    '  readonly some?: Hwb',
  ])
})

await test('a text starts with a capital and ends a sentence', () => {
  const body = generateBody({
    '(base)': [
      { description: 'shows unicode, not unicodes', name: 'a' },
      { description: 'Asks why?', name: 'b' },
      { description: 'Says so!', name: 'c' },
    ],
  })
  assert.deepEqual(body, [
    '  /**',
    '   * Shows Unicode, not unicodes.',
    '   */',
    '  readonly a?: Hwb',
    '',
    '  /**',
    '   * Asks why?',
    '   */',
    '  readonly b?: Hwb',
    '',
    '  /**',
    '   * Says so!',
    '   */',
    '  readonly c?: Hwb',
  ])
})

await test('a deprecation without a text says the text is missing', () => {
  const body = generateBody({
    '(base)': [{ deprecationMessage: 'use other instead', name: 'old' }],
  })
  assert.deepEqual(body, [
    '  /**',
    '   * No description in VS Code.',
    '   *',
    '   * @deprecated Use other instead.',
    '   */',
    '  readonly old?: Hwb',
  ])
})

await test('a key starting with a keyword gets its one-line disable', () => {
  const body = generateBody({
    '(base)': [
      { name: 'classForeground' },
      { name: 'classic' },
      { name: 'new' },
      { name: 'newFile' },
    ],
  })
  const disable =
    "  // eslint-disable-next-line unicorn/no-keyword-prefix -- VS Code's ID"
  assert.deepEqual(body, [
    disable,
    '  readonly classForeground?: Hwb',
    '',
    '  readonly classic?: Hwb',
    '',
    '  readonly new?: Hwb',
    '',
    disable,
    '  readonly newFile?: Hwb',
  ])
})

await test('an entry with nothing to say gets no comment', () => {
  assert.deepEqual(generateBody({ '(base)': [{ name: 'bare' }] }), [
    '  readonly bare?: Hwb',
  ])
})

await test('without base IDs the groups start the type', () => {
  assert.deepEqual(generateBody({ group: [{ name: 'leaf' }] }), [
    '  readonly group?: {',
    '    readonly leaf?: Hwb',
    '  }',
  ])
})
