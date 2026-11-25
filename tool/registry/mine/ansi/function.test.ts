import assert from 'node:assert/strict'
import { test } from 'node:test'

import { mineRegistryAnsi } from './function.ts'

const name = { localize: 'd', registerColor: 'pe' }
const nls = ['Other.', "'{0}' ANSI color in the terminal."]
const table =
  'HSi={"terminal.ansiBlack":{index:0,defaults:{light:"#000000"}},' +
  '"terminal.ansiBrightRed":{index:1,defaults:{light:"#cd3131"}}};'
const loop =
  'function G(){for(let s in HSi){let o=HSi[s],e=s.substring(13);' +
  'Tk[o.index]=pe(s,o.defaults,d(1,null,e))}}'

function mine(bundle: string): ReturnType<typeof mineRegistryAnsi> {
  return mineRegistryAnsi({ bundle, name, nls })
}

await test('the loop table gives each ANSI colour its filled template', () => {
  assert.deepEqual(mine(`pe("x",null,d(0,null)),${table}${loop}`), [
    {
      defaultAlpha: undefined,
      deprecationMessage: undefined,
      description: "'Black' ANSI color in the terminal.",
      id: 'terminal.ansiBlack',
      requiresTransparency: false,
    },
    {
      defaultAlpha: undefined,
      deprecationMessage: undefined,
      description: "'BrightRed' ANSI color in the terminal.",
      id: 'terminal.ansiBrightRed',
      requiresTransparency: false,
    },
  ])
})

await test('no loop, or two, is refused', () => {
  assert.throws(() => mine(table), {
    message: 'the ANSI colour loop is found 0 times',
    name: 'SyntaxError',
  })
  assert.throws(() => mine(`${table}${loop}${loop}`), {
    message: 'the ANSI colour loop is found 2 times',
  })
})

await test('a loop whose text has no slot or index is refused', () => {
  for (const description of ['d(0,null,e)', 'd(x,null,e)', 't(1,null,e)']) {
    assert.throws(
      () => mine(`${table}${loop.replace('d(1,null,e)', () => description)}`),
      {
        message: `the ANSI colour loop describes its colours with ${description}`,
      },
      description
    )
  }
})

await test('a loop without its header, cut or table is refused', () => {
  assert.throws(
    () => mine(`${table}${loop.replace('for(let s in', 'for(const s of')}`),
    {
      message: 'the ANSI colour loop over s has no table or name offset',
    }
  )
  assert.throws(
    () => mine(`${table}y.substring(2);${loop.replace('.substring(13)', '')}`),
    { message: 'the ANSI colour loop over s has no table or name offset' }
  )
  assert.throws(
    () => mine(`${table}${loop.replace('substring(13)', 'substring(k)')}`),
    {
      message: 'the ANSI colour loop cuts its names at k',
    }
  )
  assert.throws(() => mine(loop), {
    message: 'the ANSI colour loop table HSi is not found',
  })
  assert.throws(() => mine(`HSi={x:1};${loop}`), {
    message: 'the ANSI colour loop table has an entry x:1',
  })
})
