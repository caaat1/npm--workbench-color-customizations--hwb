import { readTextIndent } from "../../text/indent/read/function.js";
import { spliceText } from "../../text/splice/function.js";
import { addSettingsBlock } from "../block/add/function.js";
import { fillSettingsEmpty } from "../empty/fill/function.js";
import { settingsKey } from "../key/const.js";
import { readSettingsLayout } from "../layout/read/function.js";
import { findSettingsNode } from "../node/find/function.js";
import { readSettings } from "../read/function.js";
import { writeSettingsValue } from "../value/write/function.js";
export function writeSettings({ settings, text, }) {
    const filled = fillSettingsEmpty(text);
    readSettings(filled);
    const block = findSettingsNode(filled, [settingsKey]);
    if (block === undefined) {
        return addSettingsBlock({ settings, text: filled });
    }
    const inserted = writeSettingsValue({
        indent: readTextIndent(filled, block.offset),
        layout: readSettingsLayout(filled),
        value: settings,
    });
    return spliceText({ inserted, span: block, text: filled });
}
