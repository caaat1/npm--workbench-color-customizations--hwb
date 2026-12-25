import { applyEdits, modify } from 'jsonc-parser';
import { settingsFormat } from "../../format/const.js";
import { settingsKey } from "../../key/const.js";
export function writeSettingsColour({ colour, id, text, }) {
    const edits = modify(text, [settingsKey, id], colour.toHex(), {
        formattingOptions: settingsFormat,
    });
    return applyEdits(text, edits);
}
