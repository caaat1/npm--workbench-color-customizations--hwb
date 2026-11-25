import { findCall } from '../../../vscode/call/find/function.ts'
import { splitCall } from '../../../vscode/call/split/function.ts'
import type { VscodeName } from '../../../vscode/name/type.ts'
import { vscodeRegisterArgument } from '../../../vscode/register/argument/const.ts'
import { readVscodeText } from '../../../vscode/text/read/function.ts'
import { mineRegistryAlpha } from '../alpha/function.ts'
import type { RegistryMined } from '../../mined/type.ts'

type RegistryCoreMineOptions = {
  readonly bundle: string
  readonly name: VscodeName
  readonly nls: readonly unknown[]
}

const transparencyMarker = {
  absent: ['', 'void 0', '!1'],
  present: '!0',
}

function requiresTransparency(argument = ''): boolean {
  if (argument === transparencyMarker.present) {
    return true
  }
  if (transparencyMarker.absent.includes(argument)) {
    return false
  }
  throw new SyntaxError(`${argument} is no transparency flag`)
}

function readId(argument = ''): string | undefined {
  if (!argument.startsWith('"')) {
    return undefined
  }
  const id: unknown = JSON.parse(argument)
  if (typeof id !== 'string') {
    throw new TypeError(`${argument} is no colour ID`)
  }
  return id
}

function mineAlpha(
  { bundle, name }: RegistryCoreMineOptions,
  parts: readonly string[]
): string | undefined {
  if (!requiresTransparency(parts.at(vscodeRegisterArgument.transparency))) {
    return undefined
  }
  return mineRegistryAlpha({
    bundle,
    defaults: parts.at(vscodeRegisterArgument.defaults),
    registerColor: name.registerColor,
  })
}

function mineCall(
  options: RegistryCoreMineOptions,
  parts: readonly string[]
): RegistryMined[] {
  const id = readId(parts.at(vscodeRegisterArgument.id))
  if (id === undefined) {
    return []
  }
  const { name, nls } = options
  const { localize } = name
  return [
    {
      defaultAlpha: mineAlpha(options, parts),
      deprecationMessage: readVscodeText({
        argument: parts.at(vscodeRegisterArgument.deprecation),
        localize,
        nls,
      }),
      description: readVscodeText({
        argument: parts.at(vscodeRegisterArgument.description),
        localize,
        nls,
      }),
      id,
      requiresTransparency: requiresTransparency(
        parts.at(vscodeRegisterArgument.transparency)
      ),
    },
  ]
}

export function mineRegistryCore(
  options: RegistryCoreMineOptions
): RegistryMined[] {
  const { bundle, name } = options
  return findCall({ name: name.registerColor, text: bundle }).flatMap((open) =>
    mineCall(options, splitCall({ open, text: bundle }))
  )
}
