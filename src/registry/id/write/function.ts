import { registryGroupBase } from '../../group/base/const.ts'

type RegistryIdWriteOptions = {
  readonly group: string
  readonly name: string
}

export function writeRegistryId({
  group,
  name,
}: RegistryIdWriteOptions): string {
  if (group === registryGroupBase) {
    return name
  }
  return `${group}.${name}`
}
