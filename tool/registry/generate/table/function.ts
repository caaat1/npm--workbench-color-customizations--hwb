import { compareText } from '../../../../src/text/compare/function.ts'
import { writeTypescriptKey } from '../../../../src/typescript/key/write/function.ts'
import { writeRegistryId } from '../../id/write/function.ts'
import type { Registry } from '../../type.ts'

const header =
  'export const workbenchColorCustomizationsRegistry: Readonly<\n' +
  '  Record<string, boolean>\n' +
  '> = {'

export function generateRegistryTable(registry: Registry): string {
  const lines = registry
    .flatMap(([group, entries]) =>
      entries.map(({ name, requiresTransparency }) => ({
        id: writeRegistryId({ group, name }),
        requiresTransparency,
      }))
    )
    .toSorted((left, right) => compareText(left.id, right.id))
    .map(
      ({ id, requiresTransparency }) =>
        `  ${writeTypescriptKey(id)}: ${String(requiresTransparency)},`
    )
  return [header, ...lines, '}', ''].join('\n')
}
