import {
  type Decision,
  type Project,
  buildLayerList,
  buildProject,
  extendRuleEntry,
  pluginJsonLayer,
  pluginNNamespace,
  pluginTypescriptEslintFile,
  pluginTypescriptEslintLayer,
} from '@fibber/eslint-config-taut'
import type { Linter } from 'eslint'

import packageJson from './package.json' with { type: 'json' }
import { registryGenerateTarget } from './tool/registry/generate/target/const.ts'

const decided = '2026-11-25'
const ruleKeyNameCasing = 'unicorn/key-name-casing'
const ruleReadonlyParameter =
  '@typescript-eslint/prefer-readonly-parameter-types'

function readReadonlyParameterEntry(): Linter.RuleEntry {
  const found = pluginTypescriptEslintLayer.decision.find(
    ({ kind, rule }) => rule === ruleReadonlyParameter && kind === 'relaxation'
  )
  if (found?.kind !== 'relaxation') {
    throw new Error(`${ruleReadonlyParameter}: taut decides no relaxation`)
  }
  return found.entry
}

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
    files: [registryGenerateTarget.type],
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
    files: [registryGenerateTarget.type],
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
    files: [registryGenerateTarget.table, registryGenerateTarget.type],
    kind: 'relaxation',
    lesson:
      'a size limit keeps a file readable by a person; a generated mirror ' +
      'is read through its source',
    reason:
      'the generated type and table mirror the registry, one colour per ' +
      'entry, over a thousand in each file; a split by group needs an ' +
      'index of some 200 imports, past max-dependencies and max-lines both, ' +
      'and a split by tens means nothing',
    rule: 'max-lines',
  },
  {
    decided,
    entry: extendRuleEntry(readReadonlyParameterEntry(), {
      allow: [{ from: 'file', name: 'Hwb', path: 'src/hwb/class.ts' }],
    }),
    files: [...pluginTypescriptEslintFile],
    kind: 'relaxation',
    lesson:
      'a rule that cannot see immutability is told where it is, by name, ' +
      'not by loosening what it counts',
    reason:
      'Hwb is frozen, its fields are readonly and its methods return new ' +
      'colours, but taut counts any class with methods as mutable; the ' +
      'palette input is made of Hwb by design',
    rule: ruleReadonlyParameter,
  },
  {
    decided,
    entry: 'off',
    files: ['skill/evals/**'],
    kind: 'relaxation',
    lesson:
      'a naming rule governs the names the house chooses, not the names a ' +
      'format it uses has fixed',
    reason:
      'the eval format names each case folder in kebab-case (read by ' +
      'claude plugin eval and skill-creator), so the folders cannot be ' +
      'camelCase',
    rule: 'unicorn/filename-case',
  },
  {
    decided,
    entry: 'off',
    files: [registryGenerateTarget.type],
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
    files: [registryGenerateTarget.type],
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
    entry: 'off',
    files: ['registry/data.json'],
    kind: 'relaxation',
    lesson:
      'a naming rule governs the names the house chooses, not the names ' +
      'it has to quote',
    reason:
      'every key in the registry is a group name VS Code chose (modernUI ' +
      'among them), and the one the house added, (base), is set apart ' +
      'by its parentheses',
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

const config: Linter.Config[] = [
  { ignores: ['dist/', 'skill/evals/*/files/'] },
  ...taut.config,
  {
    name: 'workbench-color-customizations-hwb/bin',
    settings: {
      [pluginNNamespace]: {
        convertPath: [
          {
            exclude: ['src/**/*.test.ts'],
            include: ['src/**/*.ts'],
            replace: [String.raw`^src/(.+)\.ts$`, 'dist/$1.js'],
          },
        ],
      },
    },
  },
]

export { taut }
export default config
