import { parse, printParseErrorCode } from 'jsonc-parser';
import { settingsKey } from "../key/const.js";
function readErrors(errors) {
    return errors
        .map(({ error, offset }) => `${printParseErrorCode(error)} at ${String(offset)}`)
        .join(', ');
}
function readObject(value, what) {
    if (typeof value !== 'object' || value?.constructor !== Object) {
        throw new TypeError(`${what} is not an object`);
    }
    return value;
}
function readRoot(text) {
    const errors = [];
    const settings = parse(text, errors, { allowTrailingComma: true });
    if (errors.length > 0) {
        throw new SyntaxError(`settings.json does not parse: ${readErrors(errors)}`);
    }
    return readObject(settings, 'settings.json');
}
export function readSettings(text) {
    const settings = readRoot(text);
    const colours = Reflect.get(settings, settingsKey);
    if (colours === undefined) {
        return {};
    }
    return Object.fromEntries(Object.entries(readObject(colours, `settings.json: ${settingsKey}`)));
}
