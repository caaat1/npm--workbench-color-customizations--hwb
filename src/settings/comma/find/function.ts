import { createScanner } from 'jsonc-parser'

export function findSettingsComma(
  text: string,
  offset: number
): number | undefined {
  const scanner = createScanner(text, true)
  scanner.setPosition(offset)
  scanner.scan()
  const found = scanner.getTokenOffset()
  if (text.startsWith(',', found)) {
    return found
  }
  return undefined
}
