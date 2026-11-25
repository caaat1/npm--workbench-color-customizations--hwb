import { findCall } from '../../../vscode/call/find/function.ts'
import { splitCall } from '../../../vscode/call/split/function.ts'
import { vscodeRegisterArgument } from '../../../vscode/register/argument/const.ts'

type RegistryAlphaMineOptions = {
  readonly bundle: string
  readonly defaults: string | undefined
  readonly registerColor: string
}

type AliasFindOptions = RegistryAlphaMineOptions & {
  readonly alias: string
}

const aliasHopMax = 3
const themeOrder = ['dark', 'light', 'hcDark', 'hcLight']
const patternHex = /^"#(?<digits>[\da-f]{8}|[\da-f]{4})"$/iv
const patternIdentifier = /^[$A-Z_a-z][\w$]*$/v
const patternIdentifierPart = /[\w$.]/v
const shortHexLength = 4
const alphaLength = 2

function readHexAlpha(literal: string): string | undefined {
  const digits = patternHex.exec(literal)?.groups?.['digits']
  if (digits === undefined) {
    return undefined
  }
  if (digits.length === shortHexLength) {
    return digits.slice(-1).repeat(alphaLength).toLowerCase()
  }
  return digits.slice(-alphaLength).toLowerCase()
}

function readThemeAlpha(defaults: string): string | undefined {
  const entries = splitCall({ open: 0, text: defaults })
  for (const theme of themeOrder) {
    const entry = entries.find((part) => part.startsWith(`${theme}:`))
    const alpha = readHexAlpha(entry?.slice(theme.length + 1) ?? '')
    if (alpha !== undefined) {
      return alpha
    }
  }
  return undefined
}

function findAliasDefaults({
  alias,
  bundle,
  registerColor,
}: AliasFindOptions): string | undefined {
  const marker = `${alias}=`
  const open = findCall({ name: registerColor, text: bundle }).find((index) => {
    const start = index - registerColor.length - marker.length
    return (
      bundle.slice(start, start + marker.length) === marker &&
      !patternIdentifierPart.test(bundle.slice(start - 1, start))
    )
  })
  if (open === undefined) {
    return undefined
  }
  return splitCall({ open, text: bundle }).at(vscodeRegisterArgument.defaults)
}

export function mineRegistryAlpha(
  options: RegistryAlphaMineOptions
): string | undefined {
  let { defaults = '' } = options
  for (let hop = 0; hop <= aliasHopMax; hop += 1) {
    if (defaults.startsWith('"')) {
      return readHexAlpha(defaults)
    }
    if (defaults.startsWith('{')) {
      return readThemeAlpha(defaults)
    }
    if (hop === aliasHopMax || !patternIdentifier.test(defaults)) {
      return undefined
    }
    defaults = findAliasDefaults({ ...options, alias: defaults }) ?? ''
  }
  return undefined
}
