import { settingsKey } from "../../key/const.js";
import { findSettingsNode } from "../../node/find/function.js";
import { addSettingsProperty } from "../../property/add/function.js";
export function addSettingsBlock({ settings, text, }) {
    const parent = findSettingsNode(text, []);
    if (parent === undefined) {
        throw new TypeError('settings.json is not an object');
    }
    return addSettingsProperty({
        key: settingsKey,
        parent,
        previous: parent.children?.at(-1),
        text,
        value: settings,
    });
}
