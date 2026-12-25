const indentWidth = 2

export function writeIndent(depth: number): string {
  return ' '.repeat(indentWidth * depth)
}
