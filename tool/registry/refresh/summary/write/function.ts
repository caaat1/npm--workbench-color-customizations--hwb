import type { VscodeInstall } from '../../../../vscode/install/type.ts'
import type { RegistryRefresh } from '../../type.ts'

type RefreshSummaryWriteOptions = {
  readonly install: Pick<VscodeInstall, 'commit' | 'version'>
  readonly refresh: RegistryRefresh
}

const commitShortLength = 8

function writeList(label: string, ids: readonly string[]): string[] {
  return [`${label}: ${String(ids.length)}`, ...ids.map((id) => `  ${id}`)]
}

export function writeRefreshSummary({
  install,
  refresh: { compare, count },
}: RefreshSummaryWriteOptions): string {
  const { added, changed, removed } = compare
  const commit = install.commit.slice(0, commitShortLength)
  return [
    `VS Code ${install.version} (${commit}): ${String(count)} colours`,
    ...writeList('added', added),
    ...writeList('changed', changed),
    ...writeList('removed', removed),
    '',
  ].join('\n')
}
