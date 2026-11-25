import { access, readFile, readdir } from 'node:fs/promises'
import path from 'node:path'

import type { VscodeInstall } from '../type.ts'

type VscodeInstallReadOptions = {
  readonly root: string
}

async function hasApp(folder: string): Promise<boolean> {
  try {
    await access(path.join(folder, 'resources', 'app', 'product.json'))
    return true
  } catch {
    return false
  }
}

async function listApp(folder: string): Promise<string[]> {
  if (await hasApp(folder)) {
    return [path.join(folder, 'resources', 'app')]
  }
  return []
}

async function findApp(root: string): Promise<string> {
  /* eslint-disable-next-line security/detect-non-literal-fs-filename --
     the developer's own VS Code install, read only */
  const names = await readdir(root)
  const folders = [root, ...names.map((name) => path.join(root, name))]
  const listed = await Promise.all(
    folders.map(async (folder) => await listApp(folder))
  )
  const found = listed.flat()
  const [app] = found
  if (app === undefined || found.length > 1) {
    throw new Error(
      `${root} holds ${String(found.length)} VS Code installs; set ` +
        'VSCODE_INSTALL_DIR to the folder that holds resources/app'
    )
  }
  return app
}

async function readJson(file: string): Promise<unknown> {
  /* eslint-disable-next-line security/detect-non-literal-fs-filename --
     the developer's own VS Code install, read only */
  const data: unknown = JSON.parse(await readFile(file, 'utf8'))
  return data
}

async function readText(file: string, key: string): Promise<string> {
  const data = await readJson(file)
  if (typeof data !== 'object' || data?.constructor !== Object) {
    throw new TypeError(`${file} is not an object`)
  }
  const value: unknown = Reflect.get(data, key)
  if (typeof value !== 'string') {
    throw new TypeError(`${file}: ${key} is not a string`)
  }
  return value
}

export async function readVscodeInstall({
  root,
}: VscodeInstallReadOptions): Promise<VscodeInstall> {
  const app = await findApp(root)
  const git = path.join(app, 'extensions', 'git')
  const out = path.join(app, 'out')
  const [bundle, commit, gitNls, gitPackage, nls, version] = await Promise.all([
    /* eslint-disable-next-line security/detect-non-literal-fs-filename --
       the developer's own VS Code install, read only */
    readFile(
      path.join(out, 'vs', 'workbench', 'workbench.desktop.main.js'),
      'utf8'
    ),
    readText(path.join(app, 'product.json'), 'commit'),
    readJson(path.join(git, 'package.nls.json')),
    readJson(path.join(git, 'package.json')),
    readJson(path.join(out, 'nls.messages.json')),
    readText(path.join(app, 'package.json'), 'version'),
  ])
  return { bundle, commit, gitNls, gitPackage, nls, version }
}
