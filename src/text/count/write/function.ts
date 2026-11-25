type CountWriteOptions = {
  readonly count: number
  readonly noun: string
}

export function writeCount({ count, noun }: CountWriteOptions): string {
  if (count === 1) {
    return `1 ${noun}`
  }
  return `${String(count)} ${noun}s`
}
