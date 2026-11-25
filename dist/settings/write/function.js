import { applyEdits, modify } from 'jsonc-parser';
import { settingsKey } from "../key/const.js";
const formattingOptions = { eol: '\n', insertSpaces: true, tabSize: 2 };
export function writeSettings({ settings, text, }) {
    const edits = modify(text, [settingsKey], settings, { formattingOptions });
    return applyEdits(text, edits);
}
