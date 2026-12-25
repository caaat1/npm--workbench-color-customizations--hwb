import {
  type Node as JsonNode,
  findNodeAtLocation,
  parseTree,
} from 'jsonc-parser'

export function findSettingsNode(
  text: string,
  path: readonly string[]
): JsonNode | undefined {
  const root = parseTree(text)
  if (root === undefined) {
    return undefined
  }
  return findNodeAtLocation(root, [...path])
}
