import type { RegistryMeta } from '../../../../src/registry/meta/type.ts'
import { writeTypescriptText } from '../../../../src/typescript/text/write/function.ts'

export function generateRegistryMeta({
  lastVerified,
  source,
}: RegistryMeta): string {
  return [
    "import type { RegistryMeta } from './type.ts'",
    '',
    'export const registryMeta: RegistryMeta = {',
    `  lastVerified: ${writeTypescriptText(lastVerified)},`,
    '  source: {',
    `    commit: ${writeTypescriptText(source.commit)},`,
    `    product: ${writeTypescriptText(source.product)},`,
    `    version: ${writeTypescriptText(source.version)},`,
    '  },',
    '}',
    '',
  ].join('\n')
}
