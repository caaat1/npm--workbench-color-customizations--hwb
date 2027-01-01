import {
  type Decision,
  type DecisionRelaxation,
  extendRuleEntry,
  fileCode,
  pluginImportXLayer,
} from '@fibber/eslint-config-taut'

import { palettePath } from '../../path/const.ts'

type PaletteDecisionBuildOptions = Readonly<{
  files?: readonly string[]
}>

const decided = '2026-11-25'
const ruleExtraneous = 'import-x/no-extraneous-dependencies'

function readExtraneousEntry(): DecisionRelaxation['entry'] {
  const code = fileCode.join(',')
  const found = pluginImportXLayer.decision.find(
    ({ files, kind, rule }) =>
      rule === ruleExtraneous &&
      kind === 'relaxation' &&
      files?.join(',') === code
  )
  if (found?.kind !== 'relaxation') {
    throw new Error(`${ruleExtraneous}: taut decides no relaxation`)
  }
  return found.entry
}

export function buildPaletteDecision({
  files = [`**/${palettePath}`],
}: PaletteDecisionBuildOptions = {}): Decision[] {
  return [
    {
      decided,
      entry: 'off',
      files: [...files],
      kind: 'relaxation',
      lesson:
        'a rule against unexplained numbers guards logic; in data the ' +
        'numbers are what is said',
      reason:
        'a palette is colours written as code: its hues, whiteness, ' +
        'blackness and steps are the data, named by the keys they set',
      rule: '@typescript-eslint/no-magic-numbers',
    },
    {
      decided,
      entry: 'off',
      files: [...files],
      kind: 'relaxation',
      lesson:
        'a module whose job is one value built at load is that side effect',
      reason:
        'a palette module builds its colours and the one export ' +
        'workbench-color-customizations-hwb reads when it is imported; ' +
        'there is no later moment to build them in',
      rule: 'unicorn/no-top-level-side-effects',
    },
    {
      decided,
      entry: extendRuleEntry(readExtraneousEntry(), { devDependencies: true }),
      files: [...files],
      kind: 'relaxation',
      lesson:
        'a dependency rule asks who will run the file; for a palette, that ' +
        'is the developer',
      reason:
        'only the developer’s workbench-color-customizations-hwb ' +
        'command loads the palette, where the project is developed, so the ' +
        'package is a devDependency and is installed there',
      rule: ruleExtraneous,
    },
  ]
}
