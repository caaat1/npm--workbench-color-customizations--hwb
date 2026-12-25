import assert from 'node:assert/strict'
import { mkdtemp, readFile, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { test } from 'node:test'

import { Hwb } from '../../../hwb/class.ts'

import { writeSlideColour } from './function.ts'

const id = 'sideBar.background'

function writeText(hex: string): string {
  return `{\n  "workbench.colorCustomizations": { "${id}": "${hex}" }\n}\n`
}

async function writeOver(hex: string): Promise<string> {
  const root = await mkdtemp(path.join(tmpdir(), 'hwb-slide-'))
  const file = path.join(root, 'settings.json')
  await writeFile(file, writeText(hex))
  await writeSlideColour({ colour: Hwb.fromHex('#204060ff'), file, id })
  return await readFile(file, 'utf8')
}

await test('a colour of any written length is replaced whole', async () => {
  const expected = writeText('#204060ff')
  assert.equal(await writeOver('#331826ff'), expected)
  assert.equal(await writeOver('#fff'), expected)
  assert.equal(await writeOver('#331826ff and more'), expected)
})
