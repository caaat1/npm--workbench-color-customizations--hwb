import { readFile } from 'node:fs/promises';
const settingsEmpty = '{}\n';
export async function readSettingsFile(file) {
    try {
        /* eslint-disable-next-line security/detect-non-literal-fs-filename --
           the developer's own workspace settings, found from its root */
        return await readFile(file, 'utf8');
    }
    catch (error) {
        if (Reflect.get(new Object(error), 'code') === 'ENOENT') {
            return settingsEmpty;
        }
        throw new Error(`${file} cannot be read`, { cause: error });
    }
}
