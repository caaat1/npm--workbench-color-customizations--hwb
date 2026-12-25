import { applyEdits, modify } from 'jsonc-parser';
import { settingsFormat } from "../format/const.js";
import { settingsKey } from "../key/const.js";
export function writeSettings({ settings, text, }) {
    const edits = modify(text, [settingsKey], settings, {
        formattingOptions: settingsFormat,
    });
    return applyEdits(text, edits);
}
