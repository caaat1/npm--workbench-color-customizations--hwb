import assert from 'node:assert/strict'
import { test } from 'node:test'

import { buildLayerList, buildProject } from '@fibber/eslint-config-taut'
import { ESLint, type Linter } from 'eslint'

import { palettePath } from '../../path/const.ts'

import { buildPaletteDecision } from './function.ts'

type RulesReadOptions = {
  readonly file: string
  readonly files: readonly string[]
}

const extraneous = 'import-x/no-extraneous-dependencies'
const filesDefault = [`**/${palettePath}`]

async function readRules({
  file,
  files,
}: RulesReadOptions): Promise<Readonly<Record<string, unknown>>> {
  const { config } = buildProject({
    decision: buildPaletteDecision({ files }),
    layer: buildLayerList({ engines: '>=26.0.0' }),
  })
  const overrideConfig: Linter.Config[] = [...config]
  const eslint = new ESLint({ overrideConfig, overrideConfigFile: true })
  const computed: unknown = await eslint.calculateConfigForFile(file)
  const rules: unknown = Reflect.get(new Object(computed), 'rules')
  return Object.fromEntries(Object.entries(new Object(rules)))
}

function isOff(entry: unknown): boolean {
  const [level] = [entry].flat()
  return level === 0 || level === 'off'
}

function hasOption(entry: unknown, name: string): boolean {
  const [, options] = [entry].flat()
  return Reflect.get(new Object(options), name) === true
}

await test('by default the records cover the convention palette path', () => {
  assert.deepEqual(
    buildPaletteDecision(),
    buildPaletteDecision({ files: filesDefault })
  )
})

await test('a palette file has the three rules relaxed, other code not', async () => {
  const inPalette = await readRules({ file: palettePath, files: filesDefault })
  const inSource = await readRules({ file: 'src/a.ts', files: filesDefault })
  for (const rule of [
    '@typescript-eslint/no-magic-numbers',
    'unicorn/no-top-level-side-effects',
  ]) {
    assert.equal(isOff(inPalette[rule]), true, rule)
    assert.equal(isOff(inSource[rule]), false, rule)
  }
  assert.equal(hasOption(inPalette[extraneous], 'devDependencies'), true)
  assert.equal(hasOption(inSource[extraneous], 'devDependencies'), false)
  assert.equal(hasOption(inPalette[extraneous], 'peerDependencies'), true)
})

await test('a palette at another path takes its own files', async () => {
  const rules = await readRules({ file: 'colours.ts', files: ['colours.ts'] })
  assert.equal(isOff(rules['unicorn/no-top-level-side-effects']), true)
  const decision = buildPaletteDecision({ files: ['colours.ts'] })
  assert.ok(decision.every(({ files }) => files?.join(',') === 'colours.ts'))
})
