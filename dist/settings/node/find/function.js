import { findNodeAtLocation, parseTree, } from 'jsonc-parser';
export function findSettingsNode(text, path) {
    const root = parseTree(text);
    if (root === undefined) {
        return undefined;
    }
    return findNodeAtLocation(root, [...path]);
}
