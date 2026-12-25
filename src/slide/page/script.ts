import { Hwb } from '../../hwb/class.ts'
import { message } from '../../message.ts'

import type { SlidePageChannel } from './channel/type.ts'
import { moveSlide } from './move/function.ts'

type SlidePageRow = {
  readonly channel: SlidePageChannel
  readonly output: HTMLElement
  readonly read: (colour: Hwb) => number
  readonly slider: HTMLInputElement
  readonly unit: string
}

const saveInterval = 100
const { page } = message
const {
  status: { offline, saved, saving },
} = page

function findElement(id: string): HTMLElement {
  const element = document.querySelector<HTMLElement>(`#${CSS.escape(id)}`)
  if (element instanceof HTMLElement) {
    return element
  }
  throw new Error(`the page has no #${id}`)
}

function findSlider(channel: SlidePageChannel): HTMLInputElement {
  const slider = findElement(channel)
  if (slider instanceof HTMLInputElement) {
    return slider
  }
  throw new TypeError(`#${channel} is no input`)
}

function writePaletteValue({ alpha, blackness, hue, whiteness }: Hwb): string {
  const channels = [hue, whiteness, blackness].join(', ')
  const opaque = `new Hwb(${channels})`
  if (alpha === 1) {
    return opaque
  }
  return `${opaque}.withAlpha(${String(alpha)})`
}

const rowList: readonly SlidePageRow[] = [
  {
    channel: 'hue',
    output: findElement('hue-value'),
    read: ({ hue }) => hue,
    slider: findSlider('hue'),
    unit: '°',
  },
  {
    channel: 'whiteness',
    output: findElement('whiteness-value'),
    read: ({ whiteness }) => whiteness,
    slider: findSlider('whiteness'),
    unit: '%',
  },
  {
    channel: 'blackness',
    output: findElement('blackness-value'),
    read: ({ blackness }) => blackness,
    slider: findSlider('blackness'),
    unit: '%',
  },
]
const palette = findElement('palette')
const hex = findElement('hex')
const reset = findElement('reset')
const status = findElement('status')
const { body } = document
const {
  dataset: { colour: startHex = '', original: originalHex = '' },
} = body
const original = Hwb.fromHex(originalHex)
const state = { colour: Hwb.fromHex(startHex) }

function showColour(colour: Hwb): void {
  const {
    documentElement: { style },
  } = document
  style.setProperty('--alpha', String(colour.alpha))
  for (const { channel, output, read, slider, unit } of rowList) {
    const value = String(read(colour))
    style.setProperty(`--${channel}`, `${value}${unit.replace('°', 'deg')}`)
    slider.value = value
    output.textContent = `${value}${unit}`
  }
  palette.textContent = writePaletteValue(colour)
  hex.textContent = colour.toHex()
}

async function sendColour(colour: Hwb): Promise<string> {
  const response = await fetch('/colour', {
    body: colour.toHex(),
    method: 'PUT',
  })
  if (response.ok) {
    return saved
  }
  return await response.text()
}

async function saveColour(colour: Hwb): Promise<string> {
  try {
    return await sendColour(colour)
  } catch {
    return offline
  }
}

async function wait(duration: number): Promise<undefined> {
  const { promise, resolve } = Promise.withResolvers<undefined>()
  setTimeout(resolve, duration)
  await promise
}

const changeStream = new ReadableStream<Hwb>({
  start: (controller): undefined => {
    function change(colour: Hwb): void {
      state.colour = colour
      showColour(colour)
      status.textContent = saving
      controller.enqueue(colour)
    }
    for (const { channel, slider } of rowList) {
      slider.addEventListener('input', () => {
        const { colour } = state
        change(moveSlide({ channel, colour, value: slider.valueAsNumber }))
      })
    }
    reset.addEventListener('click', () => {
      change(original)
    })
  },
})
const saveStream = new TransformStream<Hwb, never>(
  {
    transform: async (colour): Promise<undefined> => {
      if (colour !== state.colour) {
        return
      }
      const text = await saveColour(colour)
      if (colour === state.colour) {
        status.textContent = text
      }
      await wait(saveInterval)
    },
  },
  undefined,
  new CountQueuingStrategy({ highWaterMark: 1 })
)

showColour(state.colour)
changeStream.pipeThrough(saveStream)
