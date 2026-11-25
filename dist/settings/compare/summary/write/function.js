function writeList(label, ids) {
    return [`${label}: ${String(ids.length)}`, ...ids.map((id) => `  ${id}`)];
}
export function writeSettingsCompareSummary({ added, changed, removed, }) {
    return [
        ...writeList('added', added),
        ...writeList('changed', changed),
        ...writeList('removed', removed),
        '',
    ].join('\n');
}
