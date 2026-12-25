import { spliceText } from "../../../text/splice/function.js";
import { addSettingsBlock } from "../../block/add/function.js";
import { fillSettingsEmpty } from "../../empty/fill/function.js";
import { settingsKey } from "../../key/const.js";
import { findSettingsNode } from "../../node/find/function.js";
import { addSettingsProperty } from "../../property/add/function.js";
import { findSettingsPropertyBefore } from "../../property/before/find/function.js";
import { readSettings } from "../../read/function.js";
function addColour({ hex, id, text }) {
    const block = findSettingsNode(text, [settingsKey]);
    if (block === undefined) {
        return addSettingsBlock({ settings: { [id]: hex }, text });
    }
    return addSettingsProperty({
        key: id,
        parent: block,
        previous: findSettingsPropertyBefore(block, id),
        text,
        value: hex,
    });
}
export function writeSettingsColour({ colour, id, text, }) {
    const filled = fillSettingsEmpty(text);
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
