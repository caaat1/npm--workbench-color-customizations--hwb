import assert from 'node:assert/strict'
import { test } from 'node:test'

import { Hwb } from '../../../hwb/class.ts'

import { moveSlide } from './function.ts'

const opaque = new Hwb(330, 9.45, 79.87)
const colour = opaque.withAlpha(0.5)

await test('a slider moves its own channel and keeps the alpha', () => {
  const hue = moveSlide({ channel: 'hue', colour, value: 210 })
  assert.equal(String(hue), 'hwb(210 9.45% 79.87% / 0.5)')
  const whiteness = moveSlide({ channel: 'whiteness', colour, value: 12 })
  assert.equal(String(whiteness), 'hwb(330 12% 79.87% / 0.5)')
  const blackness = moveSlide({ channel: 'blackness', colour, value: 50 })
  assert.equal(String(blackness), 'hwb(330 9.45% 50% / 0.5)')
})

await test('the other percentage yields where the two would pass 100', () => {
  const whiteness = moveSlide({ channel: 'whiteness', colour, value: 60 })
  assert.equal(String(whiteness), 'hwb(330 60% 40% / 0.5)')
  const blackness = moveSlide({ channel: 'blackness', colour, value: 100 })
  assert.equal(String(blackness), 'hwb(330 0% 100% / 0.5)')
})
