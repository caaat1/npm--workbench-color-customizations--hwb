import assert from 'node:assert/strict'
import { mkdtemp, readFile, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { Readable } from 'node:stream'
import { text } from 'node:stream/consumers'
import { test } from 'node:test'

import { Hwb } from '../../../../hwb/class.ts'
import type { Slide } from '../../../type.ts'
import type { SlideServerRequest } from '../../request/type.ts'

import { readSlideServerReply } from './function.ts'

const authority = '127.0.0.1:4000'
const settings =
  '{\n  // keep me\n  "workbench.colorCustomizations": {\n' +
  '    "sideBar.background": "#331826ff", // and me\n' +
  '    "tab.border": "#000000ff"\n  }\n}\n'
async function readGood(): Promise<string> {
  return await text(Readable.from(['#204060ff']))
}

async function readBad(): Promise<string> {
  return await text(Readable.from(['red']))
}

const save: SlideServerRequest = {
  authority,
  host: authority,
  method: 'PUT',
  origin: `http://${authority}`,
  readBody: readGood,
  url: '/colour',
}

async function makeSlide(content = settings): Promise<Slide> {
  const root = await mkdtemp(path.join(tmpdir(), 'hwb-slide-'))
  const file = path.join(root, 'settings.json')
  await writeFile(file, content)
  const original = Hwb.fromHex('#331826ff')
  return { file, id: 'sideBar.background', original }
}

await test('a save changes the one colour and nothing else', async () => {
  const slide = await makeSlide()
  const { code } = await readSlideServerReply({ request: save, slide })
  assert.equal(code, 200)
  assert.equal(
    await readFile(slide.file, 'utf8'),
    settings.replace('#331826ff', '#204060ff')
  )
})

await test('another site can neither save nor read', async () => {
  const slide = await makeSlide()
  const replyList = await Promise.all(
    [
      { ...save, origin: 'https://example.com' },
      { ...save, origin: undefined },
      { ...save, host: 'example.com:4000' },
      { ...save, method: 'POST' },
      { ...save, host: 'example.com:4000', method: 'GET', url: '/' },
    ].map(async (request) => await readSlideServerReply({ request, slide }))
  )
  assert.deepEqual(
    replyList.map(({ code }) => code),
    [403, 403, 403, 403, 403]
  )
  assert.equal(await readFile(slide.file, 'utf8'), settings)
})

await test('a file the page does not need is not served', async () => {
  const slide = await makeSlide()
  const request = { ...save, method: 'GET', url: '/package.json' }
  const { code } = await readSlideServerReply({ request, slide })
  assert.equal(code, 404)
})

await test('a bad colour or broken settings write nothing', async () => {
  const slide = await makeSlide()
  const bad = await readSlideServerReply({
    request: { ...save, readBody: readBad },
    slide,
  })
  assert.equal(bad.code, 500)
  assert.match(bad.body, /red is not/v)
  assert.equal(await readFile(slide.file, 'utf8'), settings)
  const broken = await makeSlide('{ "a": ')
  const reply = await readSlideServerReply({ request: save, slide: broken })
  assert.equal(reply.code, 500)
  assert.equal(await readFile(broken.file, 'utf8'), '{ "a": ')
})
