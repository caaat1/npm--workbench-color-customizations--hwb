import assert from 'node:assert/strict'
import { test } from 'node:test'

import { Hwb } from './class.ts'

const vectors: readonly (readonly [string, string])[] = [
  ['#ff0000ff', 'hwb(0 0% 0%)'],
  ['#008000ff', 'hwb(120 0% 49.8%)'],
  ['#2e5c8aff', 'hwb(210 18.04% 45.88%)'],
  ['#808080ff', 'hwb(0 50.2% 49.8%)'],
  ['#ffffffff', 'hwb(0 100% 0%)'],
  ['#000000ff', 'hwb(0 0% 100%)'],
  ['#00800080', 'hwb(120 0% 49.8% / 0.502)'],
]
const modulus = 2_147_483_647
const multiplier = 48_271

function* minstd(seed: number): Generator<number, never> {
  let state = seed % modulus
  for (;;) {
    state = (state * multiplier) % modulus
    yield state / modulus
  }
}

function writeByte(fraction: number): string {
  return Math.round(fraction * 255)
    .toString(16)
    .padStart(2, '0')
}

await test('known colours convert both ways', () => {
  for (const [hex, css] of vectors) {
    assert.equal(Hwb.fromHex(hex).toString(), css, hex)
    assert.equal(Hwb.fromHex(hex).toHex(), hex, css)
  }
})

await test('every hex survives the trip to Hwb and back', () => {
  const random = minstd(20_260_707)
  const drift: string[] = []
  for (let index = 0; index < 20_000; index += 1) {
    const bytes = Array.from({ length: 4 }, () =>
      writeByte(random.next().value)
    )
    const hex = `#${bytes.join('')}`
    const back = Hwb.fromHex(hex).toHex()
    if (back !== hex) {
      drift.push(`${hex} -> ${back}`)
    }
  }
  assert.deepEqual(drift.slice(0, 10), [])
})

await test('a colour reads as it is written, in CSS order', () => {
  const colour = new Hwb(85, 7.44, 84.31)
  assert.deepEqual(
    {
      alpha: colour.alpha,
      blackness: colour.blackness,
      hex: colour.toHex(),
      hue: colour.hue,
      text: colour.toString(),
      whiteness: colour.whiteness,
    },
    {
      alpha: 1,
      blackness: 84.31,
      hex: '#1f2813ff',
      hue: 85,
      text: 'hwb(85 7.44% 84.31%)',
      whiteness: 7.44,
    }
  )
})

await test('withAlpha makes a new colour and leaves the first alone', () => {
  const opaque = new Hwb(265, 27.06, 27.45)
  const faded = opaque.withAlpha(0.5)
  assert.equal(opaque.alpha, 1)
  assert.equal(faded.alpha, 0.5)
  assert.notEqual(faded, opaque)
  assert.equal(faded.toHex(), '#7545b980')
})

await test('a colour cannot be changed once made', () => {
  const colour = new Hwb(85, 7.44, 84.31)
  assert.ok(Object.isFrozen(colour))
  assert.equal(Reflect.set(colour, 'hue', 90), false)
  assert.equal(colour.hue, 85)
})

await test('each colour has one spelling: out-of-range values are refused', () => {
  const black = new Hwb(0, 0, 100)
  const refused = {
    alphaHigh: (): Hwb => black.withAlpha(1.5),
    blacknessNegative: (): Hwb => new Hwb(0, 0, -1),
    hue360: (): Hwb => new Hwb(360, 0, 0),
    hueInfinite: (): Hwb => new Hwb(Infinity, 0, 0),
    hueNegative: (): Hwb => new Hwb(-10, 0, 0),
    sumPast100: (): Hwb => new Hwb(0, 60, 50),
    whitenessHigh: (): Hwb => new Hwb(0, 101, 0),
  }
  for (const [name, make] of Object.entries(refused)) {
    assert.throws(make, RangeError, name)
  }
  const grey = new Hwb(0, 50, 50)
  assert.equal(grey.toHex(), '#808080ff')
})

await test('a value finer than hex holds is refused', () => {
  const black = new Hwb(0, 0, 100)
  const refused = {
    alpha: (): Hwb => black.withAlpha(0.5005),
    hue: (): Hwb => new Hwb(85.05, 0, 0),
    whiteness: (): Hwb => new Hwb(0, 7.444, 0),
  }
  for (const [name, make] of Object.entries(refused)) {
    assert.throws(make, /finer than a hex colour holds/v, name)
  }
})

await test('fromHex takes only #rrggbb and #rrggbbaa', () => {
  assert.equal(Hwb.fromHex('#2e5c8a').toString(), 'hwb(210 18.04% 45.88%)')
  for (const bad of ['#fff', '2e5c8a', '#2e5c8g', '#2e5c8aff00']) {
    assert.throws(() => Hwb.fromHex(bad), SyntaxError, bad)
  }
})
