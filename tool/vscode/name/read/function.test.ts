import assert from 'node:assert/strict'
import { test } from 'node:test'

import { readVscodeName } from './function.ts'

const definition = 'function pe(s,o,e){return Bxt.registerColor(s,o,e)}'
const anchor = 'nn=pe("foreground",{dark:"#CCCCCC"},d(4994,null))'

await test('the minified names come from the definition and an anchor', () => {
  assert.deepEqual(readVscodeName(`x;${definition};${anchor};`), {
    localize: 'd',
    registerColor: 'pe',
  })
})

await test('other calls of the colour are no anchor', () => {
  const bundle = `${definition};q.getColor("foreground");pe("other",null,"Text.");${
    anchor
  }`
  assert.deepEqual(readVscodeName(bundle), {
    localize: 'd',
    registerColor: 'pe',
  })
})

await test('no wrapper, or two, is refused', () => {
  assert.throws(() => readVscodeName(anchor), {
    message: 'the bundle defines 0 registerColor wrappers',
  })
  const second = 'function ie(s){return Q.registerColor(s)}'
  assert.throws(() => readVscodeName(`${definition}${second}${anchor}`), {
    message: 'the bundle defines 2 registerColor wrappers',
  })
})

await test('an anchor without a localized text is refused', () => {
  const message = 'the "foreground" colour has no localized description'
  assert.throws(() => readVscodeName(definition), { message })
  assert.throws(
    () => readVscodeName(`${definition};pe("foreground",null,"Plain.")`),
    { message }
  )
  assert.throws(
    () =>
      readVscodeName(
        `${definition};pe("foreground",null,d(1,null));` +
          'pe("foreground",null,t(2,null))'
      ),
    { message }
  )
  for (const description of ['"a"+d(1,null)', 'd(1,null)+"a"']) {
    assert.throws(
      () =>
        readVscodeName(`${definition};pe("foreground",null,${description})`),
      { message },
      description
    )
  }
})
