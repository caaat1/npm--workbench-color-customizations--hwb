import assert from 'node:assert/strict'
import { test } from 'node:test'

import { readVscodeText } from './function.ts'

const nls = ['Zero text.', 'Fills {0} and {1}, {0} again.', '  Padded.  ', 7]

function read(argument: string | undefined): string | undefined {
  return readVscodeText({ argument, localize: 'd', nls })
}

await test('a localized text is read from the message table', () => {
  assert.equal(read('d(0,null)'), 'Zero text.')
  assert.equal(read('d(2,null)'), 'Padded.')
})

await test('literal arguments fill the numbered slots', () => {
  assert.equal(read('d(1,null,"a",2)'), 'Fills a and 2, a again.')
  assert.equal(read('d(1,null,"x",-1.5)'), 'Fills x and -1.5, x again.')
  assert.equal(read('d(1,null,"x",1.50)'), 'Fills x and 1.5, x again.')
  assert.throws(() => read('d(1,null,"a",)'), {
    message: ' is no literal to fill a text with',
  })
})

await test('a literal text is read as it stands', () => {
  assert.equal(read(String.raw`"Says \"hi\"."`), 'Says "hi".')
})

await test('absent and empty texts read as none', () => {
  for (const argument of [undefined, '', 'void 0', '""', '" "']) {
    assert.equal(read(argument), undefined, String(argument))
  }
})

await test('a text that is no localized message is refused', () => {
  for (const argument of [
    'd(9,null)',
    'd(3,null)',
    'd(x,null)',
    'd(0,undefined)',
    'd(0,null)+d(1,null)',
    'd(1,null,e)',
  ]) {
    assert.throws(() => read(argument), { name: /Error$/v }, argument)
  }
  assert.throws(() => read('d(1,null,e)'), {
    message: 'e is no literal to fill a text with',
  })
  assert.throws(() => read('d(9,null)'), {
    message: 'd(9,null) names no localized text',
  })
})

await test('any other argument is refused', () => {
  assert.throws(() => read('nn'), {
    message: 'nn is no text the registry can read',
    name: 'SyntaxError',
  })
  assert.throws(() => read('t(0,null)'), {
    message: 't(0,null) is no text the registry can read',
  })
  assert.throws(() => read('"7"+1'), { name: 'SyntaxError' })
  assert.throws(() => read('d(0,null)+x'), {
    message: 'd(0,null)+x is no text the registry can read',
  })
})
