import assert from 'node:assert/strict'
import { test } from 'node:test'

import { splitCall } from './function.ts'

function split(text: string): string[] {
  return splitCall({ open: text.indexOf('('), text })
}

await test('a call splits into its trimmed top-level arguments', () => {
  assert.deepEqual(split('f( a , b,c )'), ['a', 'b', 'c'])
})

await test('brackets keep their commas inside one argument', () => {
  assert.deepEqual(
    split('pe("id",{dark:"#fff",light:g(a,.4)},[1,2],d(5,null))+rest'),
    ['"id"', '{dark:"#fff",light:g(a,.4)}', '[1,2]', 'd(5,null)']
  )
})

await test('strings hide brackets, commas and escaped quotes', () => {
  assert.deepEqual(split(`${String.raw`f("a,(b", 'c\'),d', `}\`e}\`,f)`), [
    '"a,(b"',
    String.raw`'c\'),d'`,
    '`e}`',
    'f',
  ])
})

await test('the call ends at its own closing bracket', () => {
  assert.deepEqual(split('x=f(a)),g(b)'), ['a'])
  assert.deepEqual(split('f()'), [''])
})

await test('an unclosed call or string is refused', () => {
  assert.throws(() => split('f(a,(b)'), {
    message: 'the call at 1 is not closed',
    name: 'SyntaxError',
  })
  assert.throws(() => split('f("a)'), {
    message: 'the string at 2 is not closed',
    name: 'SyntaxError',
  })
})
