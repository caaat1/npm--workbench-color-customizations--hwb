import path from 'node:path';
import { readPalette } from "../../../palette/read/function.js";
import { compareSettings } from "../../../settings/compare/function.js";
import { readSettingsFile } from "../../../settings/file/read/function.js";
import { readSettings } from "../../../settings/read/function.js";
import { writeCount } from "../../../text/count/write/function.js";
export async function readCliCommand({ cwd, palette, }) {
    const colours = await readPalette(path.resolve(cwd, palette));
    const file = path.join(cwd, '.vscode', 'settings.json');
    const text = await readSettingsFile(file);
    const settings = colours.toSettings();
    return {
        compare: compareSettings({
            actual: readSettings(text),
            expected: settings,
        }),
        count: writeCount({ count: Object.keys(settings).length, noun: 'colour' }),
        file,
        settings,
        text,
    };
}
