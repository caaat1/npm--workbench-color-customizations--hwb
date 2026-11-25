type CallSplitOptions = {
  readonly open: number
  readonly text: string
}

const bracketOpening = '([{'
const bracketClosing = ')]}'
const quoteMark = '"\'`'
const escapeLength = 2

function skipString(text: string, start: number): number {
  const quote = text.at(start)
  let index = start + 1
  while (index < text.length) {
    const character = text.at(index)
    if (character === quote) {
      return index
    }
    if (character === '\\') {
      index += escapeLength
    } else {
      index += 1
    }
  }
  throw new SyntaxError(`the string at ${String(start)} is not closed`)
}

function readNext(text: string, index: number): number {
  if (quoteMark.includes(text.at(index) ?? ' ')) {
    return skipString(text, index) + 1
  }
  return index + 1
}

function readDepth(character: string, depth: number): number {
  if (bracketOpening.includes(character)) {
    return depth + 1
  }
  if (bracketClosing.includes(character)) {
    return depth - 1
  }
  return depth
}

function readParts(text: string, cuts: readonly number[]): string[] {
  return cuts
    .slice(0, -1)
    .map((cut, index) => text.slice(cut + 1, cuts.at(index + 1)).trim())
}

export function splitCall({ open, text }: CallSplitOptions): string[] {
  const cuts = [open]
  let depth = 0
  for (
    let index = open + 1;
    index < text.length;
    index = readNext(text, index)
  ) {
    const character = text.at(index) ?? ' '
    if (depth === 0 && bracketClosing.includes(character)) {
      return readParts(text, [...cuts, index])
    }
    if (depth === 0 && character === ',') {
      cuts.push(index)
    }
    depth = readDepth(character, depth)
  }
  throw new SyntaxError(`the call at ${String(open)} is not closed`)
}
