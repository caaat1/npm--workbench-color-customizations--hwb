import {
  type Decision,
  type Project,
  buildLayerList,
  buildProject,
  extendRuleEntry,
  pluginJsonLayer,
} from '@fibber/eslint-config-taut'
import type { Linter } from 'eslint'

import packageJson from './package.json' with { type: 'json' }
import { registryGenerateTarget } from './tool/registry/generate/target/const.ts'

const decided = '2026-11-25'
const ruleKeyNameCasing = 'unicorn/key-name-casing'

function readKeyNameCasingEntry(): Linter.RuleEntry {
  const [, value] =
    pluginJsonLayer.baseline
      .flatMap(({ rules }) => Object.entries(rules ?? {}))
      .find(([name]) => name === ruleKeyNameCasing) ?? []
  if (value === undefined) {
    throw new Error(`${ruleKeyNameCasing}: not in the JSON baseline`)
  }
  return value
}

const decision: Decision[] = [
  {
    decided,
    entry: 'off',
    files: [registryGenerateTarget],
    kind: 'relaxation',
    lesson:
      'an example shows how to call or build a thing; a list of optional ' +
      'keys is used by writing one',
    reason:
      'the generated type holds 941 optional colour keys, each an Hwb; an ' +
      'example per key would repeat new Hwb(…) 941 times and say nothing ' +
      'the type does not',
    rule: 'jsdoc/require-example',
  },
  {
    decided,
    entry: 'off',
    files: [registryGenerateTarget],
    kind: 'relaxation',
    lesson:
      'when two rules cannot both hold, keep the one the reader meets; ' +
      'reflowing serves a hand that edits',
    reason:
      'the generated type is never edited by hand, and its comments carry ' +
      'VS Code’s descriptions, many longer than one 80-column line; ' +
      'max-len keeps them wrapped, so the generator wraps them',
    rule: 'unicorn/no-manually-wrapped-comments',
  },
  {
    decided,
    entry: 'off',
    files: [registryGenerateTarget],
    kind: 'relaxation',
    lesson:
      'a size limit keeps a file readable by a person; a generated mirror ' +
      'is read through its source',
    reason:
      'the generated type mirrors the registry, 941 keys in one file; a ' +
      'split by group needs an index of 203 imports, past max-dependencies ' +
      'and max-lines both, and a split by tens means nothing',
    rule: 'max-lines',
  },
  {
    decided,
    entry: 'off',
    files: [registryGenerateTarget],
    kind: 'relaxation',
    lesson:
      'a prose rule judges the house’s prose; quoted text keeps its ' +
      'author’s words',
    reason:
      'the descriptions are VS Code’s; the generator fixes their first ' +
      'capital and final period, but the rule refuses one that opens with ' +
      'a quoted name (‘Black’ ANSI color)',
    rule: 'jsdoc/match-description',
  },
  {
    decided,
    entry: 'off',
    files: [registryGenerateTarget],
    kind: 'relaxation',
    lesson:
      'a prose rule judges the house’s prose; quoted text keeps its ' +
      'author’s words',
    reason:
      'the descriptions are VS Code’s; the rule reads e.g. and ie. as ' +
      'sentence ends and a wrapped line opening with a name as a new ' +
      'sentence, which only rewording VS Code would avoid',
    rule: 'jsdoc/require-description-complete-sentence',
  },
  {
    decided,
    entry: extendRuleEntry(readKeyNameCasingEntry(), {
      ignore: [String.raw`^\(base\)$`],
    }),
    files: ['registry/data.json'],
    kind: 'relaxation',
    lesson: 'exempt the one name the format reserves, not the file',
    reason:
      '(base) is the registry’s reserved group for colour IDs without a ' +
      'dot; the parentheses keep it apart from any camelCase group VS Code ' +
      'may add',
    rule: ruleKeyNameCasing,
  },
  {
    decided,
    entry: extendRuleEntry(readKeyNameCasingEntry(), {
      ignore: [String.raw`^\$schema$`],
    }),
    files: ['registry/schema.json'],
    kind: 'relaxation',
    lesson: 'exempt the one name the format reserves, not the file',
    reason: '$schema is a JSON Schema keyword; the spec fixes its spelling',
    rule: ruleKeyNameCasing,
  },
  {
    decided,
    entry: 'off',
    files: ['registry/schema.json'],
    kind: 'relaxation',
    lesson: 'an identifier written as a URL is still an identifier',
    reason:
      'the draft-07 meta-schema’s identifier is spelled with plain http; ' +
      'validators compare it as a string, and an https spelling names no ' +
      'schema they know',
    rule: 'unicorn/prefer-https',
  },
]

const taut: Project = buildProject({
  decision,
  layer: buildLayerList({ engines: packageJson.engines.node }),
})

const config: Linter.Config[] = [{ ignores: ['dist/'] }, ...taut.config]

export { taut }
export default config
