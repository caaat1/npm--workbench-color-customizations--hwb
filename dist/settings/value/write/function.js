export function writeSettingsValue({ indent, layout: { eol, unit }, value, }) {
    const json = JSON.stringify(value, undefined, unit);
    return json.replaceAll('\n', () => `${eol}${indent}`);
}
