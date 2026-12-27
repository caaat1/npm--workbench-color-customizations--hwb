import assert from 'node:assert/strict'
import { mkdir, mkdtemp, readFile, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { test } from 'node:test'
import { pathToFileURL } from 'node:url'

import { readSettings } from '../../settings/read/function.ts'
import { writePalette } from '../../palette/write/function.ts'
import { runCli } from '../run/function.ts'

const palettePath = '.vscode/settings/workbench.colorCustomizations.ts'
const settings =
  '{\n  // keep me\n  "workbench.colorCustomizations": {\n' +
  '    "sideBar.background": "#283318ff",\n' +
  '    "statusBar.foreground": "#fff"\n  }\n}\n'

async function makeWorkspace(): Promise<string> {
  const cwd = await mkdtemp(path.join(tmpdir(), 'hwb-init-'))
  await mkdir(path.join(cwd, '.vscode'))
  await writeFile(path.join(cwd, '.vscode', 'settings.json'), settings)
  return cwd
}

await test('init writes the palette from the colours in settings.json', async () => {
  const cwd = await makeWorkspace()
  assert.deepEqual(await runCli({ argv: ['init'], cwd }), {
    code: 0,
    output: `${palettePath} written (2 colours)\n`,
  })
  const text = await readFile(path.join(cwd, palettePath), 'utf8')
  assert.ok(
    text.startsWith(
      "import { Hwb, WorkbenchColorCustomizations } from '@fibber/workbench-color-customizations-hwb'"
    )
  )
  assert.ok(text.includes('    background: new Hwb(84.4, 9.41, 80),\n'))
})

await test('init leaves an existing palette alone', async () => {
  const cwd = await makeWorkspace()
  await runCli({ argv: ['init'], cwd })
  const file = path.join(cwd, palettePath)
  await writeFile(file, '// mine\n')
  assert.deepEqual(await runCli({ argv: ['init'], cwd }), {
    code: 1,
    output: `${palettePath} already exists; init writes a new palette only\n`,
  })
  assert.equal(await readFile(file, 'utf8'), '// mine\n')
})

await test('a palette init writes checks clean against its settings', async () => {
  const cwd = await makeWorkspace()
  const library = pathToFileURL(
    path.join(import.meta.dirname, '../../index.ts')
  )
  const text = writePalette({
    settings: readSettings(settings),
    specifier: library.href,
  })
  await mkdir(path.join(cwd, '.vscode', 'settings'))
  await writeFile(path.join(cwd, palettePath), text)
  assert.deepEqual(await runCli({ argv: ['check'], cwd }), {
    code: 1,
    output:
      'settings.json differs from the palette:\nadded: 0\n' +
      'changed: 1\n  statusBar.foreground\nremoved: 0\n',
  })
  await runCli({ argv: ['write'], cwd })
  const checked = await runCli({ argv: ['check'], cwd })
  assert.equal(checked.code, 0)
})
