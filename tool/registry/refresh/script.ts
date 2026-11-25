import { homedir } from 'node:os'
import path from 'node:path'
import { parseArgs } from 'node:util'

import { readVscodeInstall } from '../../vscode/install/read/function.ts'

import { refreshRegistry } from './function.ts'
import { writeRefreshSummary } from './summary/write/function.ts'

const { values } = parseArgs({
  options: {
    'dry-run': { default: false, type: 'boolean' },
    vscode: {
      default: path.join(
        homedir(),
        'AppData',
        'Local',
        'Programs',
        'Microsoft VS Code'
      ),
      type: 'string',
    },
  },
})
const install = await readVscodeInstall({ root: values.vscode })
const now = new Date()
const refresh = await refreshRegistry({
  install,
  isDryRun: values['dry-run'],
  today: now.toISOString().slice(0, 'yyyy-mm-dd'.length),
})
process.stdout.write(writeRefreshSummary({ install, refresh }))
