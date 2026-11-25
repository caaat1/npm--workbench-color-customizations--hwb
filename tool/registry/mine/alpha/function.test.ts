import assert from 'node:assert/strict'
import { test } from 'node:test'

import { mineRegistryAlpha } from './function.ts'

const bundle =
  'xa=pe("decoy","#000000ff",d(5,null)),' +
  'o.a=pe("member","#000000ee",d(6,null)),' +
  'a=pe("one","#11223344",d(1,null)),' +
  'b=pe("two",a,d(2,null)),' +
  'c=pe("three",b,d(3,null)),' +
  'e=pe("four",c,d(4,null))'

function mine(defaults: string | undefined): string | undefined {
  return mineRegistryAlpha({ bundle, defaults, registerColor: 'pe' })
}

await test('a hex literal gives its alpha byte, in lower case', () => {
  assert.equal(mine('"#CCCCCC80"'), '80')
  assert.equal(mine('"#CCCCCCAB"'), 'ab')
  assert.equal(mine('"#000A"'), 'aa')
  assert.equal(mine('"#cccccc"'), undefined)
  assert.equal(mine('"#ccc"'), undefined)
})

await test('a theme object gives dark first, then light, then contrast', () => {
  assert.equal(mine('{dark:"#00000011",light:"#00000022"}'), '11')
  assert.equal(mine('{dark:null,light:"#00000022",hcDark:"#03"}'), '22')
  assert.equal(mine('{dark:x,light:null,hcDark:"#0003"}'), '33')
  assert.equal(mine('{dark:x,light:y,hcDark:z,hcLight:"#00000044"}'), '44')
  assert.equal(mine('{hcLight:"#00000066",hcDark:"#00000055"}'), '55')
  assert.equal(mine('{light:g(a,.4),dark:"#fff"}'), undefined)
})

await test('an alias is followed up to three hops', () => {
  assert.equal(mine('a'), '44')
  assert.equal(mine('b'), '44')
  assert.equal(mine('c'), '44')
  assert.equal(mine('e'), undefined)
})

await test('anything else gives no alpha', () => {
  for (const defaults of [undefined, 'null', 'g(a,.4)', 'missing']) {
    assert.equal(mine(defaults), undefined, String(defaults))
  }
})
