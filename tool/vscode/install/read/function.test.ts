import assert from 'node:assert/strict'
import { mkdir, mkdtemp, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { test } from 'node:test'

import { readVscodeInstall } from './function.ts'

async function writeApp(folder: string): Promise<undefined> {
  const app = path.join(folder, 'resources', 'app')
  const workbench = path.join(app, 'out', 'vs', 'workbench')
  const git = path.join(app, 'extensions', 'git')
  await mkdir(workbench, { recursive: true })
  await mkdir(git, { recursive: true })
  await Promise.all([
    writeFile(path.join(app, 'product.json'), '{"commit":"abc123"}'),
    writeFile(path.join(app, 'package.json'), '{"version":"1.2.3"}'),
    writeFile(path.join(app, 'out', 'nls.messages.json'), '["a","b"]'),
    writeFile(path.join(workbench, 'workbench.desktop.main.js'), 'bundle'),
    writeFile(path.join(git, 'package.json'), '{"contributes":{}}'),
    writeFile(path.join(git, 'package.nls.json'), '{"key":"Text"}'),
  ])
}

const expected = {
  bundle: 'bundle',
  commit: 'abc123',
  gitNls: { key: 'Text' },
  gitPackage: { contributes: {} },
  nls: ['a', 'b'],
  version: '1.2.3',
}

await test('an install in a versioned folder under the root is read', async () => {
  const root = await mkdtemp(path.join(tmpdir(), 'hwb-vscode-'))
  await writeApp(path.join(root, '8a14f0cc1b'))
  await mkdir(path.join(root, 'bin'))
  assert.deepEqual(await readVscodeInstall({ root }), expected)
})

await test('a root that holds resources/app itself is read', async () => {
  const root = await mkdtemp(path.join(tmpdir(), 'hwb-vscode-'))
  await writeApp(root)
  assert.deepEqual(await readVscodeInstall({ root }), expected)
})

await test('no install, or two, asks for the folder', async () => {
  const root = await mkdtemp(path.join(tmpdir(), 'hwb-vscode-'))
  function writeMessage(count: number): string {
    return (
      `${root} holds ${String(count)} VS Code installs; set ` +
      'VSCODE_INSTALL_DIR to the folder that holds resources/app'
    )
  }
  await assert.rejects(readVscodeInstall({ root }), {
    message: writeMessage(0),
  })
  await writeApp(path.join(root, 'one'))
  await writeApp(path.join(root, 'two'))
  await assert.rejects(readVscodeInstall({ root }), {
    message: writeMessage(2),
  })
})

await test('a version or commit that is no string is refused', async () => {
  const root = await mkdtemp(path.join(tmpdir(), 'hwb-vscode-'))
  await writeApp(root)
  const product = path.join(root, 'resources', 'app', 'product.json')
  await writeFile(product, '{"commit":7}')
  await assert.rejects(readVscodeInstall({ root }), {
    message: `${product}: commit is not a string`,
    name: 'TypeError',
  })
  await writeFile(product, '[]')
  await assert.rejects(readVscodeInstall({ root }), {
    message: `${product} is not an object`,
    name: 'TypeError',
  })
})
