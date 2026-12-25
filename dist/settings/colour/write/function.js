import { stripComments } from 'jsonc-parser';
import { spliceText } from "../../../text/splice/function.js";
import { settingsKey } from "../../key/const.js";
import { findSettingsNode } from "../../node/find/function.js";
import { addSettingsProperty } from "../../property/add/function.js";
import { readSettings } from "../../read/function.js";
function fillEmpty(text) {
    if (stripComments(text).trim() === '') {
        return `{}${text}`;
    }
    return text;
}
function addColour({ hex, id, text }) {
    const block = findSettingsNode(text, [settingsKey]);
    if (block !== undefined) {
        return addSettingsProperty({ key: id, parent: block, text, value: hex });
    }
    const root = findSettingsNode(text, []);
    if (root === undefined) {
        throw new TypeError('settings.json is not an object');
    }
    const value = { [id]: hex };
    return addSettingsProperty({ key: settingsKey, parent: root, text, value });
}
export function writeSettingsColour({ colour, id, text, }) {
    const filled = fillEmpty(text);
    readSettings(filled);
    const hex = colour.toHex();
    const present = findSettingsNode(filled, [settingsKey, id]);
    if (present === undefined) {
        return addColour({ hex, id, text: filled });
    }
    return spliceText({
        inserted: JSON.stringify(hex),
        span: present,
        text: filled,
    });
}
