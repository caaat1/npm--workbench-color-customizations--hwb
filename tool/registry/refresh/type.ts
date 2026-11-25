import type { RegistryCompare } from '../compare/type.ts'

export type RegistryRefresh = {
  readonly compare: RegistryCompare
  readonly count: number
}
