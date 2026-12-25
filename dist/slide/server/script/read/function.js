import { readFile } from 'node:fs/promises';
import path from 'node:path';
export async function readSlideServerScript(name) {
    const distribution = path.join(import.meta.dirname, '../../../../../dist');
    switch (name) {
        case '/hwb/class.js': {
            return await readFile(path.join(distribution, 'hwb/class.js'), 'utf8');
        }
        case '/message.js': {
            return await readFile(path.join(distribution, 'message.js'), 'utf8');
        }
        case '/slide/page/move/function.js': {
            const file = path.join(distribution, 'slide/page/move/function.js');
            return await readFile(file, 'utf8');
        }
        case '/slide/page/script.js': {
            return await readFile(path.join(distribution, 'slide/page/script.js'), 'utf8');
        }
        default: {
            return undefined;
        }
    }
}
