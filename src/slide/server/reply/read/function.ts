import { Hwb } from '../../../../hwb/class.ts'
import { readSlideColour } from '../../../colour/read/function.ts'
import { writeSlideColour } from '../../../colour/write/function.ts'
import { slidePageStyle } from '../../../page/style/const.ts'
import { writeSlidePage } from '../../../page/write/function.ts'
import type { Slide } from '../../../type.ts'
import type { SlideServerRequest } from '../../request/type.ts'
import { readSlideServerScript } from '../../script/read/function.ts'
import type { SlideServerReply } from '../type.ts'

type SlideServerReplyReadOptions = {
  readonly request: SlideServerRequest
  readonly slide: Slide
}

const codeOk = 200
const codeForbidden = 403
const codeMissing = 404
const codeFailed = 500
const typePlain = 'text/plain'

function writeOk(body: string, type = typePlain): SlideServerReply {
  return { body, code: codeOk, type }
}

function writeEmpty(code: number): SlideServerReply {
  return { body: '', code, type: typePlain }
}

async function readScript(path: string): Promise<SlideServerReply> {
  const script = await readSlideServerScript(path)
  if (script === undefined) {
    return writeEmpty(codeMissing)
  }
  return writeOk(script, 'text/javascript')
}

async function readPath(path: string, slide: Slide): Promise<SlideServerReply> {
  if (path === '/style.css') {
    return writeOk(slidePageStyle, 'text/css')
  }
  if (path !== '/') {
    return await readScript(path)
  }
  const { file, id, original } = slide
  const colour = await readSlideColour({ file, id })
  return writeOk(writeSlidePage({ colour, id, original }), 'text/html')
}

function isOwnSave({
  authority,
  method,
  origin,
  url,
}: SlideServerRequest): boolean {
  const isSave = method === 'PUT' && url === '/colour'
  return isSave && origin === `http://${authority}`
}

async function readReply({
  request,
  slide: { file, id, original },
}: SlideServerReplyReadOptions): Promise<SlideServerReply> {
  const { authority, host, method, readBody, url = '/' } = request
  if (host !== authority) {
    return writeEmpty(codeForbidden)
  }
  if (method === 'GET') {
    return await readPath(url, { file, id, original })
  }
  if (!isOwnSave(request)) {
    return writeEmpty(codeForbidden)
  }
  await writeSlideColour({ colour: Hwb.fromHex(await readBody()), file, id })
  return writeOk('')
}

export async function readSlideServerReply(
  options: SlideServerReplyReadOptions
): Promise<SlideServerReply> {
  try {
    return await readReply(options)
  } catch (error) {
    return {
      body: String(Reflect.get(new Object(error), 'message')),
      code: codeFailed,
      type: typePlain,
    }
  }
}
