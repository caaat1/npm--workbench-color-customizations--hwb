type RegistryIdWriteOptions = {
  readonly group: string
  readonly name: string
}

const groupBase = '(base)'

export function writeRegistryId({
  group,
  name,
}: RegistryIdWriteOptions): string {
  if (group === groupBase) {
    return name
  }
  return `${group}.${name}`
}
