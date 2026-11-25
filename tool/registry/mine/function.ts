import { compareText } from '../../../src/text/compare/function.ts'
import type { VscodeInstall } from '../../vscode/install/type.ts'
import { readVscodeName } from '../../vscode/name/read/function.ts'
import type { RegistryMined } from '../mined/type.ts'

import { mineRegistryAnsi } from './ansi/function.ts'
import { mineRegistryCore } from './core/function.ts'
import { mineRegistryGit } from './git/function.ts'

export function mineRegistry({
  bundle,
  gitNls,
  gitPackage,
  nls,
}: VscodeInstall): RegistryMined[] {
  if (!Array.isArray(nls)) {
    throw new TypeError('nls.messages.json is not a list')
  }
  const name = readVscodeName(bundle)
  const mined = [
    ...mineRegistryCore({ bundle, name, nls }),
    ...mineRegistryAnsi({ bundle, name, nls }),
    ...mineRegistryGit({ gitNls, gitPackage }),
  ].toSorted((left, right) => compareText(left.id, right.id))
  const doubled = mined
    .slice(1)
    .filter(({ id }, index) => mined.at(index)?.id === id)
  if (doubled.length > 0) {
    throw new Error(
      `registered twice: ${doubled.map(({ id }) => id).join(', ')}`
    )
  }
  return mined
}
