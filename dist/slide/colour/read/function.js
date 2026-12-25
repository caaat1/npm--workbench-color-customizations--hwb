import { expandHex } from "../../../hex/expand/function.js";
import { Hwb } from "../../../hwb/class.js";
import { message } from "../../../message.js";
import { readSettingsFile } from "../../../settings/file/read/function.js";
import { readSettings } from "../../../settings/read/function.js";
export async function readSlideColour({ file, id, }) {
    const settings = readSettings(await readSettingsFile(file));
    const hex = Reflect.get(settings, id);
    if (typeof hex !== 'string') {
        throw new TypeError(message.error.slideColourUnset({ id }));
    }
    return Hwb.fromHex(expandHex(hex));
}
