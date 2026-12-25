import { Hwb } from "../../../../hwb/class.js";
import { readSlideColour } from "../../../colour/read/function.js";
import { writeSlideColour } from "../../../colour/write/function.js";
import { slidePageStyle } from "../../../page/style/const.js";
import { writeSlidePage } from "../../../page/write/function.js";
import { readSlideServerScript } from "../../script/read/function.js";
const codeOk = 200;
const codeForbidden = 403;
const codeMissing = 404;
const codeFailed = 500;
const typePlain = 'text/plain';
function writeOk(body, type = typePlain) {
    return { body, code: codeOk, type };
}
function writeEmpty(code) {
    return { body: '', code, type: typePlain };
}
async function readScript(path) {
    const script = await readSlideServerScript(path);
    if (script === undefined) {
        return writeEmpty(codeMissing);
    }
    return writeOk(script, 'text/javascript');
}
async function readPath(path, slide) {
    if (path === '/style.css') {
        return writeOk(slidePageStyle, 'text/css');
    }
    if (path !== '/') {
        return await readScript(path);
    }
    const { file, id, original } = slide;
    const colour = await readSlideColour({ file, id });
    return writeOk(writeSlidePage({ colour, id, original }), 'text/html');
}
function isOwnSave({ authority, method, origin, url, }) {
    const isSave = method === 'PUT' && url === '/colour';
    return isSave && origin === `http://${authority}`;
}
async function readReply({ request, slide: { file, id, original }, }) {
    const { authority, host, method, readBody, url = '/' } = request;
    if (host !== authority) {
        return writeEmpty(codeForbidden);
    }
    if (method === 'GET') {
        return await readPath(url, { file, id, original });
    }
    if (!isOwnSave(request)) {
        return writeEmpty(codeForbidden);
    }
    await writeSlideColour({ colour: Hwb.fromHex(await readBody()), file, id });
    return writeOk('');
}
export async function readSlideServerReply(options) {
    try {
        return await readReply(options);
    }
    catch (error) {
        return {
            body: String(Reflect.get(new Object(error), 'message')),
            code: codeFailed,
            type: typePlain,
        };
    }
}
