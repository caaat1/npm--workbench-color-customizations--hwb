import { registry } from '../../../registry/const.ts'
import { writeRegistryId } from '../../../registry/id/write/function.ts'

export const workbenchColorCustomizationsRegistry: ReadonlyMap<
  string,
  boolean
> = new Map(
  registry.flatMap(([group, entries]) =>
    entries.map(({ name, requiresTransparency }) => [
      writeRegistryId({ group, name }),
      requiresTransparency,
    ])
  )
)
