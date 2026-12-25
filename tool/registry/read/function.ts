import type { RegistryEntry } from '../../../src/registry/entry/type.ts'
import type { RegistryGroup } from '../../../src/registry/group/type.ts'
import type { Registry } from '../../../src/registry/type.ts'

type Fields = readonly (readonly [string, unknown])[]

const patternAlpha = /^[\da-f]{2}$/iv

function readObject(value: unknown, where: string): Fields {
  if (typeof value !== 'object' || value?.constructor !== Object) {
    throw new TypeError(`${where} is not an object`)
  }
  return Object.entries(value)
}

function findField(
  fields: Fields,
  key: string
): readonly [] | readonly [string, unknown] {
  return fields.find(([name]) => name === key) ?? []
}

function readText(
  fields: Fields,
  key: string,
  where: string
): string | undefined {
  const [, value] = findField(fields, key)
  if (value === undefined || (typeof value === 'string' && value !== '')) {
    return value
  }
  throw new TypeError(`${where}.${key} is not a non-empty string`)
}

function readAlpha(fields: Fields, where: string): string | undefined {
  const value = readText(fields, 'defaultAlpha', where)
  if (value === undefined || patternAlpha.test(value)) {
    return value
  }
  throw new TypeError(`${where}.defaultAlpha ${value} is not two hex digits`)
}

function requiresTransparency(fields: Fields, where: string): boolean {
  const [, value] = findField(fields, 'needsTransparency')
  if (value === undefined || value === true) {
    return value !== undefined
  }
  throw new TypeError(`${where}.needsTransparency is stored only as true`)
}

function readEntry(value: unknown, where: string): RegistryEntry {
  const fieldAllowed: ReadonlySet<string> = new Set([
    'defaultAlpha',
    'deprecationMessage',
    'description',
    'name',
    'needsTransparency',
  ])
  const fields = readObject(value, where)
  for (const [key] of fields) {
    if (!fieldAllowed.has(key)) {
      throw new TypeError(`${where} has an unknown field ${key}`)
    }
  }
  const name = readText(fields, 'name', where)
  if (name === undefined) {
    throw new TypeError(`${where}.name is missing`)
  }
  return {
    defaultAlpha: readAlpha(fields, where),
    deprecationMessage: readText(fields, 'deprecationMessage', where),
    description: readText(fields, 'description', where),
    name,
    requiresTransparency: requiresTransparency(fields, where),
  }
}

function readGroup([group, list]: readonly [string, unknown]): RegistryGroup {
  const where = `registry.${group}`
  if (!Array.isArray(list)) {
    throw new TypeError(`${where} is not a list`)
  }
  const entries = list.map((item: unknown, index) =>
    readEntry(item, `${where}[${String(index)}]`)
  )
  return [group, entries]
}

export function readRegistry(data: unknown): Registry {
  return readObject(data, 'registry').map((group) => readGroup(group))
}
