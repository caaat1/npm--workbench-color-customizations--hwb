import assert from 'node:assert/strict'
import { mkdir, mkdtemp, readFile, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { test } from 'node:test'
import { pathToFileURL } from 'node:url'

import { runCli } from './function.ts'

const library = pathToFileURL(path.join(import.meta.dirname, '../../index.ts'))
const palette =
  `import { Hwb, WorkbenchColorCustomizations } from '${library.href}'\n` +
  'export const colorCustomizations = new WorkbenchColorCustomizations({\n' +
  '  foreground: new Hwb(0, 100, 0),\n' +
  '  sideBar: { background: new Hwb(85, 9.45, 79.87) },\n' +
  '})\n'
const settings =
  '{\n  // keep me\n  "editor.fontSize": 14,\n' +
  '  "workbench.colorCustomizations": {\n' +
  '    "foreground": "#000000ff",\n    "old.gone": "#000000ff"\n  }\n}\n'

async function makeWorkspace(): Promise<string> {
  const root = await mkdtemp(path.join(tmpdir(), 'hwb-cli-'))
  await mkdir(path.join(root, '.vscode', 'settings'), { recursive: true })
  await writeFile(
    path.join(root, '.vscode', 'settings', 'workbench.colorCustomizations.ts'),
    palette
  )
  return root
}

async function readSettingsFile(root: string): Promise<string> {
  return await readFile(path.join(root, '.vscode', 'settings.json'), 'utf8')
}

await test('check reports drift, write fixes it, check then passes', async () => {
  const cwd = await makeWorkspace()
  await writeFile(path.join(cwd, '.vscode', 'settings.json'), settings)
  assert.deepEqual(await runCli({ argv: ['check'], cwd }), {
    code: 1,
    output:
      'settings.json differs from the palette:\n' +
      'added: 1\n  sideBar.background\nchanged: 1\n  foreground\n' +
      'removed: 1\n  old.gone\n',
  })
  const written = await runCli({ argv: ['write'], cwd })
  assert.equal(written.code, 0)
  assert.ok(written.output.startsWith('settings.json written (2 colours):\n'))
  assert.equal(
    await readSettingsFile(cwd),
    '{\n  // keep me\n  "editor.fontSize": 14,\n' +
      '  "workbench.colorCustomizations": {\n' +
      '    "foreground": "#ffffffff",\n' +
      '    "sideBar.background": "#283318ff"\n  }\n}\n'
  )
  assert.deepEqual(await runCli({ argv: ['check'], cwd }), {
    code: 0,
    output: 'settings.json matches the palette (2 colours)\n',
  })
  assert.deepEqual(await runCli({ argv: ['write'], cwd }), {
    code: 0,
    output: 'settings.json already matches the palette (2 colours)\n',
  })
})

await test('write makes settings.json when there is none', async () => {
  const cwd = await makeWorkspace()
  const checked = await runCli({ argv: ['check'], cwd })
  assert.equal(checked.code, 1)
  const written = await runCli({ argv: ['write'], cwd })
  assert.equal(written.code, 0)
  assert.match(await readSettingsFile(cwd), /"foreground": "#f{8}"/v)
})

await test('--palette names another palette, .vscode made if missing', async () => {
  const cwd = await mkdtemp(path.join(tmpdir(), 'hwb-cli-'))
  await writeFile(path.join(cwd, 'colours.ts'), palette)
  const run = await runCli({ argv: ['write', '--palette=colours.ts'], cwd })
  assert.equal(run.code, 0)
  assert.match(await readSettingsFile(cwd), /"foreground": "#f{8}"/v)
})

async function checkColours(
  colours: Readonly<Record<string, string>>
): Promise<number> {
  const cwd = await makeWorkspace()
  const text = JSON.stringify({ 'workbench.colorCustomizations': colours })
  await writeFile(path.join(cwd, '.vscode', 'settings.json'), text)
  const { code } = await runCli({ argv: ['check'], cwd })
  return code
}

await test('a changed or a removed colour alone is drift', async () => {
  const both = {
    foreground: '#ffffffff',
    'sideBar.background': '#283318ff',
  }
  const codes = await Promise.all([
    checkColours(both),
    checkColours({ ...both, foreground: '#000000ff' }),
    checkColours({ ...both, 'old.gone': '#000000ff' }),
  ])
  assert.deepEqual(codes, [0, 1, 1])
})

await test('a command other than init, write or check shows the usage', async () => {
  const cwd = await makeWorkspace()
  const runs = await Promise.all(
    [[], ['paint'], ['write', 'check']].map(
      async (argv) => await runCli({ argv, cwd })
    )
  )
  for (const run of runs) {
    assert.equal(run.code, 2)
    assert.ok(
      run.output.startsWith(
        'usage: workbench-color-customizations-hwb init|write|check'
      )
    )
  }
})

await test('a palette file without the export is refused', async () => {
  const cwd = await makeWorkspace()
  const file = path.join(cwd, 'empty.ts')
  await writeFile(file, 'export const other = 1\n')
  await assert.rejects(runCli({ argv: ['check', '--palette=empty.ts'], cwd }), {
    message:
      `${file} exports no colorCustomizations made with ` +
      'WorkbenchColorCustomizations',
    name: 'TypeError',
  })
})
