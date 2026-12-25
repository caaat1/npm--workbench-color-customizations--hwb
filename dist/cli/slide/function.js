import path from 'node:path';
import { message } from "../../message.js";
import { isRegistryId } from "../../registry/id/check/function.js";
import { startSlideServer } from "../../slide/server/start/function.js";
export async function runSlide({ cwd, id }) {
    if (!isRegistryId(id)) {
        return { code: 2, output: message.cli.slideIdUnknown({ id }) };
    }
    const file = path.join(cwd, '.vscode', 'settings.json');
    const { done, url } = await startSlideServer({ file, id });
    return { code: 0, done, output: message.cli.slideStart({ id, url }) };
}
