import assert from 'node:assert/strict'
import { test } from 'node:test'

import { mineRegistry } from './function.ts'

const bundle =
  'function pe(s,o,e){return r.registerColor(s,o,e)}' +
  'nn=pe("foreground",{dark:"#ccc"},d(0,null)),' +
  'b=pe("button.background",null,d(1,null));' +
  'HSi={"terminal.ansiRed":{index:0}};' +
  'for(let s in HSi){let e=s.substring(13);pe(s,null,d(2,null,e))}'
const install = {
  bundle,
  commit: 'abc',
  gitNls: {},
  gitPackage: {
    contributes: { colors: [{ description: 'Git.', id: 'git.blame' }] },
  },
  nls: ['Text.', 'Button.', '{0} ANSI.'],
  version: '1.0.0',
}

await test('all three sources merge, sorted by ID', () => {
  assert.deepEqual(
    mineRegistry(install).map(({ description, id }) => [id, description]),
    [
      ['button.background', 'Button.'],
      ['foreground', 'Text.'],
      ['git.blame', 'Git.'],
      ['terminal.ansiRed', 'Red ANSI.'],
    ]
  )
})

await test('an ID from two sources is refused', () => {
  const gitPackage = {
    contributes: {
      colors: [
        { description: 'Git.', id: 'foreground' },
        { description: 'Git.', id: 'terminal.ansiRed' },
      ],
    },
  }
  assert.throws(() => mineRegistry({ ...install, gitPackage }), {
    message: 'registered twice: foreground, terminal.ansiRed',
  })
})

await test('a message table that is no list is refused', () => {
  assert.throws(() => mineRegistry({ ...install, nls: {} }), {
    message: 'nls.messages.json is not a list',
    name: 'TypeError',
  })
})
