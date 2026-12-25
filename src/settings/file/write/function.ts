import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'

type SettingsFileWriteOptions = {
  readonly file: string
  readonly flag?: 'r+' | 'w'
  readonly text: string
}

export async function writeSettingsFile({
  file,
  flag = 'w',
  text,
}: SettingsFileWriteOptions): Promise<undefined> {
  /* eslint-disable-next-line security/detect-non-literal-fs-filename --
     the developer's own workspace settings, found from its root */
  await mkdir(path.dirname(file), { recursive: true })

  /* eslint-disable-next-line security/detect-non-literal-fs-filename --
     the developer's own workspace settings, found from its root */
  await writeFile(file, text, { flag })
}
