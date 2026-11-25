const patternIdentifier = /^[$A-Z_a-z][\w$]*$/v

export function writeTypescriptKey(name: string): string {
  if (patternIdentifier.test(name)) {
    return name
  }
  return `'${name}'`
}
