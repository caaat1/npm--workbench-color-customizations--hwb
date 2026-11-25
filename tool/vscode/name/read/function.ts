import { findCall } from '../../call/find/function.ts'
import { splitCall } from '../../call/split/function.ts'
import { vscodeRegisterArgument } from '../../register/argument/const.ts'
import type { VscodeName } from '../type.ts'

const patternRegisterColor =
  /function (?<name>[\w$]+)\([\w$,]*\)\{return [\w$]+\.registerColor\(/gv
const patternLocalize = /^(?<name>[\w$]+)\(\d+,null\)$/v
const idAnchor = '"foreground"'

function readRegisterColor(bundle: string): string {
  const found = new Set(
    bundle.matchAll(patternRegisterColor).map(({ groups }) => groups?.['name'])
  )
  const [registerColor] = found
  if (registerColor === undefined || found.size > 1) {
    throw new Error(
      `the bundle defines ${String(found.size)} registerColor wrappers`
    )
  }
  return registerColor
}

function readLocalize(bundle: string, registerColor: string): string {
  const found = new Set(
    findCall({ name: registerColor, text: bundle })
      .map((open) => splitCall({ open, text: bundle }))
      .filter((parts) => parts.at(vscodeRegisterArgument.id) === idAnchor)
      .map(
        (parts) =>
          patternLocalize.exec(
            parts.at(vscodeRegisterArgument.description) ?? ''
          )?.groups?.['name']
      )
  )
  const [localize] = found
  if (localize === undefined || found.size > 1) {
    throw new Error(`the ${idAnchor} colour has no localized description`)
  }
  return localize
}

export function readVscodeName(bundle: string): VscodeName {
  const registerColor = readRegisterColor(bundle)
  return { localize: readLocalize(bundle, registerColor), registerColor }
}
