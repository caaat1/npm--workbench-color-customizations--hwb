export function writeSettingsProperty({ indent, key, layout: { eol, unit }, value, }) {
    const json = JSON.stringify(value, undefined, unit);
    const indented = json.replaceAll('\n', () => `${eol}${indent}`);
    return `${JSON.stringify(key)}: ${indented}`;
}
