const patternEscape = /\\./gv

function countQuote(text: string, quote: string): number {
  return text.split(quote).length - 1
}

function writeEscape(pair: string): string {
  if (pair === String.raw`\"`) {
    return '"'
  }
  return pair
}

export function writeTypescriptText(text: string): string {
  const double = JSON.stringify(text)
  if (countQuote(text, "'") > countQuote(text, '"')) {
    return double
  }
  const body = double
    .slice(1, -1)
    .replaceAll(patternEscape, (pair) => writeEscape(pair))
    .replaceAll("'", () => String.raw`\'`)
  return `'${body}'`
}
