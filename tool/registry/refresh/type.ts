import type { RegistryCompare } from '../compare/type.ts'

export type RegistryRefresh = Readonly<{
  compare: RegistryCompare
  count: number
}>
