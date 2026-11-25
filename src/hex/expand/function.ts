const patternShort = /^#[\da-f]{3,4}$/iv
const patternDigit = /[\da-f]/giv

export function expandHex(hex: string): string {
  if (!patternShort.test(hex)) {
    return hex
  }
  return hex.replaceAll(patternDigit, (digit) => `${digit}${digit}`)
}
