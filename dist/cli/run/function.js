import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { runInit } from "../init/function.js";
import { readPalette } from "../../palette/read/function.js";
import { readSettingsFile } from "../../settings/file/read/function.js";
import { compareSettings } from "../../settings/compare/function.js";
import { writeSettingsCompareSummary } from "../../settings/compare/summary/write/function.js";
import { readSettings } from "../../settings/read/function.js";
import { writeSettings } from "../../settings/write/function.js";
const paletteDefault = '.vscode/settings/workbench.colorCustomizations.ts';
const usage = 'usage: hwb-workbench init|write|check [--palette=<file>]\n' +
    `  the palette defaults to ${paletteDefault}\n`;
function isDrift({ added, changed, removed }) {
    return added.length + changed.length + removed.length > 0;
}
async function readCommandOptions({ cwd, palette, }) {
    const colours = await readPalette(path.resolve(cwd, palette));
    const file = path.join(cwd, '.vscode', 'settings.json');
    const text = await readSettingsFile(file);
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
async function runCommand({ command, cwd, palette, }) {
    if (command === 'init') {
        return await runInit({ cwd, palette });
    }
    const options = await readCommandOptions({ cwd, palette });
    if (command === 'check') {
        return runCheck(options);
    }
    return await runWrite(options);
}
export async function runCli({ argv, cwd }) {
    const { positionals, values } = parseArgs({
        allowPositionals: true,
        args: [...argv],
        options: { palette: { default: paletteDefault, type: 'string' } },
    });
    const [command] = positionals;
    const isKnown = command === 'check' || command === 'init' || command === 'write';
    if (!isKnown || positionals.length !== 1) {
        return { code: 2, output: usage };
    }
    return await runCommand({ command, cwd, palette: values.palette });
}
