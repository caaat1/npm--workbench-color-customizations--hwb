import { Hwb } from '../../../hwb/class.ts'
import type { SlidePageChannel } from '../channel/type.ts'

type SlideMoveOptions = {
  readonly channel: SlidePageChannel
  readonly colour: Hwb
  readonly value: number
}

const percentMax = 100
const precisionPercent = 2

function yieldTo(value: number, other: number): number {
  const room = Number((percentMax - value).toFixed(precisionPercent))
  return Math.min(other, room)
}

function moveOpaque({ channel, colour, value }: SlideMoveOptions): Hwb {
  const { blackness, hue, whiteness } = colour
  if (channel === 'hue') {
    return new Hwb(value, whiteness, blackness)
  }
  if (channel === 'whiteness') {
    return new Hwb(hue, value, yieldTo(value, blackness))
  }
  return new Hwb(hue, yieldTo(value, whiteness), value)
}

export function moveSlide(options: SlideMoveOptions): Hwb {
  return moveOpaque(options).withAlpha(options.colour.alpha)
}
