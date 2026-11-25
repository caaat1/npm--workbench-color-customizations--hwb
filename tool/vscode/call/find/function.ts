type CallFindOptions = {
  readonly name: string
  readonly text: string
}

const patternIdentifierPart = /[\w$.]/v
const definitionPrefix = 'function '

function isCall(text: string, index: number): boolean {
  const before = text.slice(index - 1, index)
  const isDefinition =
    text.slice(index - definitionPrefix.length, index) === definitionPrefix
  return !patternIdentifierPart.test(before) && !isDefinition
}

export function findCall({ name, text }: CallFindOptions): number[] {
  const marker = `${name}(`
  const opens: number[] = []
  let index = text.indexOf(marker)
  while (index !== -1) {
    if (isCall(text, index)) {
      opens.push(index + name.length)
    }
    index = text.indexOf(marker, index + 1)
  }
  return opens
}
