import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
export async function writeSettingsFile({ file, flag = 'w', text, }) {
    /* eslint-disable-next-line security/detect-non-literal-fs-filename --
       the developer's own workspace settings, found from its root */
    await mkdir(path.dirname(file), { recursive: true });
    /* eslint-disable-next-line security/detect-non-literal-fs-filename --
       the developer's own workspace settings, found from its root */
    await writeFile(file, text, { flag });
}
