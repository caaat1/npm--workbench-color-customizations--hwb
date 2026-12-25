import { settingsFormat } from "../../format/const.js";
const eolWindows = '\r\n';
const indentFirst = /^[\t ]+(?=["\}])/mv;
function readEol(text) {
    if (text.includes(eolWindows)) {
        return eolWindows;
    }
    return settingsFormat.eol;
}
export function readSettingsLayout(text) {
    return {
        eol: readEol(text),
        unit: indentFirst.exec(text)?.at(0) ?? ' '.repeat(settingsFormat.tabSize),
    };
}
