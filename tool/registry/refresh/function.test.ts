import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { test } from 'node:test'

import { refreshRegistry } from './function.ts'

const install = {
  bundle:
    'function pe(s,o,e){return r.registerColor(s,o,e)}' +
    'nn=pe("foreground",null,d(0,null)),' +
    'z=pe("zzFixture.colour",null,d(0,null));' +
    'HSi={"terminal.ansiRed":{index:0}};' +
    'for(let s in HSi){let e=s.substring(13);pe(s,null,d(1,null,e))}',
  commit: 'abc',
  gitNls: {},
  gitPackage: { contributes: { colors: [] } },
  nls: ['Text.', '{0} ANSI.'],
  version: '1.0.0',
}

await test('a dry run reports the changes and writes nothing', async () => {
  const folder = path.join(import.meta.dirname, '../../../registry')
  const files = ['data.json', 'meta.json'].map((file) =>
    path.join(folder, file)
  )
  const before = await Promise.all(
    files.map(async (file) => await readFile(file, 'utf8'))
  )
  const { compare, count } = await refreshRegistry({
    install,
    isDryRun: true,
    today: '2026-01-01',
  })
  assert.equal(count, 3)
  assert.deepEqual(compare.added, ['zzFixture.colour'])
  assert.ok(compare.removed.includes('tab.border'))
  assert.ok(!compare.removed.includes('foreground'))
  const after = await Promise.all(
    files.map(async (file) => await readFile(file, 'utf8'))
  )
  assert.deepEqual(after, before)
})
