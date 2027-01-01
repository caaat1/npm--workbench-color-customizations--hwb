import { registryGroupBase } from '../../group/base/const.ts'

type RegistryIdWriteOptions = Readonly<{
  group: string
  name: string
}>

export function writeRegistryId({
  group,
  name,
}: RegistryIdWriteOptions): string {
  if (group === registryGroupBase) {
    return name
  }
  return `${group}.${name}`
}
