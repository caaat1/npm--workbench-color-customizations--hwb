import assert from 'node:assert/strict'
import { on, once } from 'node:events'
import {
  IncomingMessage,
  type Server,
  ServerResponse,
  createServer,
} from 'node:http'
import { text } from 'node:stream/consumers'

import { readSlideColour } from '../../colour/read/function.ts'
import type { Slide } from '../../type.ts'
import { readSlideServerReply } from '../reply/read/function.ts'

type SlideServerStartOptions = {
  readonly file: string
  readonly id: string
}

type SlideServerServeOptions = {
  readonly authority: string
  readonly listEvent: () => AsyncIterable<readonly unknown[]>
  readonly slide: Slide
}

type SlideServer = {
  readonly done: Promise<undefined>
  readonly server: Server
  readonly url: string
}

const host = '127.0.0.1'
const policy = "default-src 'self'; img-src data:"

async function serve({
  authority,
  listEvent,
  slide,
}: SlideServerServeOptions): Promise<undefined> {
  for await (const [request, response] of listEvent()) {
    assert.ok(request instanceof IncomingMessage)
    assert.ok(response instanceof ServerResponse)
    const { headers, method, url } = request
    const { body, code, type } = await readSlideServerReply({
      request: {
        authority,
        host: headers.host,
        method,
        origin: headers.origin,
        readBody: async () => await text(request),
        url,
      },
      slide,
    })
    response.writeHead(code, {
      'cache-control': 'no-store',
      'content-security-policy': policy,
      'content-type': `${type}; charset=utf-8`,
      'x-content-type-options': 'nosniff',
    })
    response.end(body)
  }
}

export async function startSlideServer({
  file,
  id,
}: SlideServerStartOptions): Promise<SlideServer> {
  const original = await readSlideColour({ file, id })
  const server = createServer()
  server.listen(0, host)
  await once(server, 'listening')
  const address = new Object(server.address())
  const authority = `${host}:${String(Reflect.get(address, 'port'))}`
  const slide = { file, id, original }
  const done = serve({
    authority,
    listEvent: () => on(server, 'request', { close: ['close'] }),
    slide,
  })
  return { done, server, url: `http://${authority}/` }
}
