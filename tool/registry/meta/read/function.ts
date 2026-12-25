import type { RegistryMeta } from '../../../../src/registry/meta/type.ts'

function readObject(value: unknown, where: string): object {
  if (typeof value !== 'object' || value?.constructor !== Object) {
    throw new TypeError(`${where} is not an object`)
  }
  return value
}

function readText(value: object, key: string, where: string): string {
  const text: unknown = Reflect.get(value, key)
  if (typeof text !== 'string' || text === '') {
    throw new TypeError(`${where}.${key} is not a non-empty string`)
  }
  return text
}

export function readRegistryMeta(data: unknown): RegistryMeta {
  const meta = readObject(data, 'meta')
  const source = readObject(Reflect.get(meta, 'source'), 'meta.source')
  return {
    lastVerified: readText(meta, 'lastVerified', 'meta'),
    source: {
      commit: readText(source, 'commit', 'meta.source'),
      product: readText(source, 'product', 'meta.source'),
      version: readText(source, 'version', 'meta.source'),
    },
  }
}
