import assert from 'node:assert/strict'
import { test } from 'node:test'

import { mineRegistryCore } from './function.ts'

const name = { localize: 'd', registerColor: 'pe' }
const nls = ['Plain.', 'See-through.', 'Old.']

function mine(bundle: string): ReturnType<typeof mineRegistryCore> {
  return mineRegistryCore({ bundle, name, nls })
}

await test('each literal registration becomes one mined colour', () => {
  const bundle =
    'function pe(s,o,e,t,i){return r.registerColor(s,o,e,t,i)}' +
    'a=pe("foreground",{dark:"#ccc"},d(0,null)),' +
    'b=pe("list.hover","#00000080",d(1,null),!0),' +
    'c=pe("old.one",null,"",void 0,d(2,null)),' +
    'q=pe("flagged.off",null,"Literal.",!1);' +
    'for(let s in T){pe(s,o.defaults,d(0,null,e))}'
  assert.deepEqual(mine(bundle), [
    {
      defaultAlpha: undefined,
      deprecationMessage: undefined,
      description: 'Plain.',
      id: 'foreground',
      requiresTransparency: false,
    },
    {
      defaultAlpha: '80',
      deprecationMessage: undefined,
      description: 'See-through.',
      id: 'list.hover',
      requiresTransparency: true,
    },
    {
      defaultAlpha: undefined,
      deprecationMessage: 'Old.',
      description: undefined,
      id: 'old.one',
      requiresTransparency: false,
    },
    {
      defaultAlpha: undefined,
      deprecationMessage: undefined,
      description: 'Literal.',
      id: 'flagged.off',
      requiresTransparency: false,
    },
  ])
})

await test('an opaque colour gets no alpha, even with one in its default', () => {
  const [mined] = mine('pe("solid","#00000080",d(0,null))')
  assert.equal(mined?.defaultAlpha, undefined)
})

await test('a flag that is neither set nor clear is refused', () => {
  assert.throws(() => mine('pe("odd",null,d(0,null),flag)'), {
    message: 'flag is no transparency flag',
    name: 'SyntaxError',
  })
})

await test('an ID literal that is no string is refused', () => {
  assert.throws(() => mine('pe("a"+1,null,d(0,null))'), {
    name: 'SyntaxError',
  })
})
