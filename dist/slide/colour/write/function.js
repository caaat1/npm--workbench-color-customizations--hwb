import { writeSettingsColour } from "../../../settings/colour/write/function.js";
import { readSettingsFile } from "../../../settings/file/read/function.js";
import { writeSettingsFile } from "../../../settings/file/write/function.js";
import { readSettings } from "../../../settings/read/function.js";
function chooseFlag(text, next) {
    if (Buffer.byteLength(next) === Buffer.byteLength(text)) {
        return 'r+';
    }
    return 'w';
}
export async function writeSlideColour({ colour, file, id, }) {
    const text = await readSettingsFile(file);
    readSettings(text);
    const next = writeSettingsColour({ colour, id, text });
    if (next !== text) {
        await writeSettingsFile({ file, flag: chooseFlag(text, next), text: next });
    }
}
