const indentHead = /^[\t ]*/v

export function readTextIndent(text: string, offset: number): string {
  const line = text.slice(0, offset).split('\n').at(-1) ?? ''
  return indentHead.exec(line)?.at(0) ?? ''
}
