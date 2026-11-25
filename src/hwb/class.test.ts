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

await test('rotate turns the hue and wraps round 360', () => {
  const colour = new Hwb(350, 10, 20)
  assert.equal(colour.rotate(20).toString(), 'hwb(10 10% 20%)')
  assert.equal(colour.rotate(-370).toString(), 'hwb(340 10% 20%)')
  assert.equal(colour.rotate(720).toString(), 'hwb(350 10% 20%)')
  const nearTurn = new Hwb(359.9, 0, 0)
  const nearZero = new Hwb(0.1, 0, 0)
  assert.equal(nearTurn.rotate(0.06).hue, 0)
  assert.equal(nearZero.rotate(0.2).hue, 0.3)
})

await test('whiten and blacken add points, a negative step takes away', () => {
  const colour = new Hwb(85, 7.44, 84.31)
  assert.equal(colour.whiten(5).toString(), 'hwb(85 12.44% 84.31%)')
  assert.equal(colour.blacken(-4.31).toString(), 'hwb(85 7.44% 80%)')
  assert.equal(colour.whiten(-10).toString(), 'hwb(85 0% 84.31%)')
  const faint = new Hwb(0, 0.1, 0)
  assert.equal(faint.whiten(0.2).whiteness, 0.3)
})

await test('a step past the ranges settles as CSS renders it', () => {
  const light = new Hwb(0, 80, 20)
  const olive = new Hwb(85, 7.44, 84.31)
  const grey = new Hwb(0, 50, 50)
  const red = new Hwb(0, 0, 0)
  assert.equal(light.whiten(30).toString(), 'hwb(0 83.33% 16.67%)')
  assert.equal(olive.blacken(20).toString(), 'hwb(85 6.92% 93.08%)')
  assert.equal(grey.whiten(-80).toString(), 'hwb(0 0% 50%)')
  assert.equal(red.blacken(150).toString(), 'hwb(0 0% 100%)')
})

await test('a derivation keeps the alpha and leaves the colour alone', () => {
  const opaque = new Hwb(85, 7.44, 84.31)
  const colour = opaque.withAlpha(0.5)
  for (const next of [colour.whiten(5), colour.blacken(5), colour.rotate(5)]) {
    assert.equal(next.alpha, 0.5)
  }
  assert.equal(colour.toString(), 'hwb(85 7.44% 84.31% / 0.5)')
})

await test('a step that is no finite number is refused', () => {
  const colour = new Hwb(0, 0, 0)
  assert.throws(() => colour.whiten(NaN), {
    message: 'whiten NaN is not a finite step',
    name: 'RangeError',
  })
  assert.throws(() => colour.blacken(Infinity), {
    message: 'blacken Infinity is not a finite step',
  })
  assert.throws(() => colour.rotate(-Infinity), {
    message: 'rotate -Infinity is not a finite step',
  })
})

await test('any derivation of any colour gives a valid colour', () => {
  const random = minstd(20_261_125)
  function draw(scale: number): number {
    return (random.next().value - 0.5) * scale
  }
  for (let index = 0; index < 5000; index += 1) {
    const colour = Hwb.fromHex(
      `#${Array.from({ length: 3 }, () => writeByte(random.next().value)).join('')}`
    )
    const next = colour.whiten(draw(150)).blacken(draw(150)).rotate(draw(1000))
    assert.ok(next.whiteness + next.blackness <= 100, next.toString())
    assert.match(next.toHex(), /^#[\da-f]{8}$/v)
  }
})
