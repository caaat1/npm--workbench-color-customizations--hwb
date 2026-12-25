import { registry } from '../../const.ts'
import { writeRegistryId } from '../write/function.ts'

export function isRegistryId(id: string): boolean {
  return registry.some(([group, entryList]) =>
    entryList.some(({ name }) => writeRegistryId({ group, name }) === id)
  )
}
