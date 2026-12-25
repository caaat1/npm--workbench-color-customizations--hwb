import path from 'node:path'

import { message } from '../../message.ts'
import { isRegistryId } from '../../registry/id/check/function.ts'
import { startSlideServer } from '../../slide/server/start/function.ts'
import type { CliRun } from '../run/type.ts'

type CliSlideOptions = {
  readonly cwd: string
  readonly id: string
}

export async function runSlide({ cwd, id }: CliSlideOptions): Promise<CliRun> {
  if (!isRegistryId(id)) {
    return { code: 2, output: message.cli.slideIdUnknown({ id }) }
  }
  const file = path.join(cwd, '.vscode', 'settings.json')
  const { done, url } = await startSlideServer({ file, id })
  return { code: 0, done, output: message.cli.slideStart({ id, url }) }
}
