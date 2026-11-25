import type { RegistryMined } from '../../mined/type.ts'

type RegistryGitMineOptions = {
  readonly gitNls: unknown
  readonly gitPackage: unknown
}

const patternNlsKey = /^%(?<key>.+)%$/v

function readField(
  data: unknown,
  key: string,
  where: string
): readonly [unknown] {
  if (typeof data !== 'object' || data?.constructor !== Object) {
    throw new TypeError(`${where} is not an object`)
  }
  const value: unknown = Reflect.get(data, key)
  return [value]
}

function readString(data: unknown, key: string, where: string): string {
  const [value] = readField(data, key, where)
  if (typeof value !== 'string') {
    throw new TypeError(`${where}.${key} is not a string`)
  }
  return value
}

function readDescription(gitNls: unknown, text: string): string {
  const key = patternNlsKey.exec(text)?.groups?.['key']
  if (key === undefined) {
    return text
  }
  return readString(gitNls, key, 'git package.nls.json')
}

export function mineRegistryGit({
  gitNls,
  gitPackage,
}: RegistryGitMineOptions): RegistryMined[] {
  const where = 'git package.json contributes'
  const [contributes] = readField(gitPackage, 'contributes', 'git package.json')
  const [colors] = readField(contributes, 'colors', where)
  if (!Array.isArray(colors)) {
    throw new TypeError(`${where}.colors is not a list`)
  }
  return colors.map((color: unknown, index) => {
    const at = `${where}.colors[${String(index)}]`
    return {
      defaultAlpha: undefined,
      deprecationMessage: undefined,
      description: readDescription(
        gitNls,
        readString(color, 'description', at)
      ).trim(),
      id: readString(color, 'id', at),
      requiresTransparency: false,
    }
  })
}
