import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { readPalette } from "../../palette/read/function.js";
import { compareSettings } from "../../settings/compare/function.js";
import { writeSettingsCompareSummary } from "../../settings/compare/summary/write/function.js";
import { readSettings } from "../../settings/read/function.js";
import { writeSettings } from "../../settings/write/function.js";
const paletteDefault = '.vscode/settings/workbench.colorCustomizations.ts';
const settingsEmpty = '{}\n';
const usage = 'usage: hwb-workbench write|check [--palette=<file>]\n' +
    `  the palette defaults to ${paletteDefault}\n`;
function isDrift({ added, changed, removed }) {
    return added.length + changed.length + removed.length > 0;
}
async function readText(file) {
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
async function readCommandOptions({ cwd, palette, }) {
    const colours = await readPalette(path.resolve(cwd, palette));
    const file = path.join(cwd, '.vscode', 'settings.json');
    const text = await readText(file);
    const settings = colours.toSettings();
    return {
        compare: compareSettings({
            actual: readSettings(text),
            expected: settings,
        }),
        count: `${String(Object.keys(settings).length)} colours`,
        file,
        settings,
        text,
    };
}
function runCheck({ compare, count }) {
    if (!isDrift(compare)) {
        return { code: 0, output: `settings.json matches the palette (${count})\n` };
    }
    const summary = writeSettingsCompareSummary(compare);
    return {
        code: 1,
        output: `settings.json differs from the palette:\n${summary}`,
    };
}
async function runWrite(options) {
    const { compare, count, file, settings, text } = options;
    if (!isDrift(compare)) {
        return {
            code: 0,
            output: `settings.json already matches the palette (${count})\n`,
        };
    }
    /* eslint-disable-next-line security/detect-non-literal-fs-filename --
       the developer's own workspace settings, found from its root */
    await mkdir(path.dirname(file), { recursive: true });
    /* eslint-disable-next-line security/detect-non-literal-fs-filename --
       the developer's own workspace settings, found from its root */
    await writeFile(file, writeSettings({ settings, text }));
    const summary = writeSettingsCompareSummary(compare);
    return { code: 0, output: `settings.json written (${count}):\n${summary}` };
}
export async function runCli({ argv, cwd }) {
    const { positionals, values } = parseArgs({
        allowPositionals: true,
        args: [...argv],
        options: { palette: { default: paletteDefault, type: 'string' } },
    });
    const [command] = positionals;
    if (positionals.length !== 1 ||
        (command !== 'check' && command !== 'write')) {
        return { code: 2, output: usage };
    }
    const options = await readCommandOptions({ cwd, palette: values.palette });
    if (command === 'check') {
        return runCheck(options);
    }
    return await runWrite(options);
}
