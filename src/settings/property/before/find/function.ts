import { compareText } from '../../../../text/compare/function.ts'
import type { SettingsNode } from '../../../node/type.ts'

export function findSettingsPropertyBefore(
  parent: SettingsNode,
  key: string
): SettingsNode | undefined {
  return parent.children?.findLast(({ children }) => {
    const name = children?.at(0)?.value
    return typeof name === 'string' && compareText(name, key) < 0
  })
}
