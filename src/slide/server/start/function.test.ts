import assert from 'node:assert/strict'
import { mkdtemp, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { test } from 'node:test'

import { message } from '../../../message.ts'

import { startSlideServer } from './function.ts'

const id = 'sideBar.background'
const patternImport = /from ["'](?<name>[^"']+)["']/gv

async function makeFile(colours: object): Promise<string> {
  const root = await mkdtemp(path.join(tmpdir(), 'hwb-slide-'))
  const file = path.join(root, 'settings.json')
  await writeFile(
    file,
    JSON.stringify({ 'workbench.colorCustomizations': colours })
  )
  return file
}

async function checkScript(url: string): Promise<undefined> {
  const response = await fetch(url)
  assert.equal(response.status, 200, url)
  const script = await response.text()
  await Promise.all(
    script.matchAll(patternImport).map(async ({ groups }) => {
      const next = new URL(groups?.['name'] ?? '', url)
      await checkScript(next.href)
    })
  )
}

await test('the page comes with its colour and every script', async () => {
  const file = await makeFile({ [id]: '#331826' })
  const { done, server, url } = await startSlideServer({ file, id })
  const response = await fetch(url)
  assert.match(await response.text(), /data-colour="#331826ff"/v)
  await checkScript(`${url}slide/page/script.js`)
  server.close()
  server.closeAllConnections()
  await done
})

await test('a colour the settings lack is refused at the start', async () => {
  const file = await makeFile({})
  await assert.rejects(startSlideServer({ file, id }), {
    message: message.error.slideColourUnset({ id }),
  })
})
