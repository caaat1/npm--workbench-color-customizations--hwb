import { writeSettingsValue } from "../../value/write/function.js";
export function writeSettingsProperty({ indent, key, layout, value, }) {
    const written = writeSettingsValue({ indent, layout, value });
    return `${JSON.stringify(key)}: ${written}`;
}
