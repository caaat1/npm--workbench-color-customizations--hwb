import { readTextIndent } from "../../../text/indent/read/function.js";
import { readTextSpanEnd } from "../../../text/span/end/read/function.js";
import { spliceText } from "../../../text/splice/function.js";
import { findSettingsComma } from "../../comma/find/function.js";
import { readSettingsLayout } from "../../layout/read/function.js";
import { writeSettingsProperty } from "../write/function.js";
const comma = ',';
const commentOnLine = /\/\*.*?\*\/|\/\/.*/gv;
const commentOpen = '/*';
const lineBreak = /\r?\n/v;
function insertText(text, offset, inserted) {
    return spliceText({ inserted, span: { length: 0, offset }, text });
}
function addToEmpty({ key, parent, text, value, }) {
    const layout = readSettingsLayout(text);
    const outer = readTextIndent(text, parent.offset);
    const indent = `${outer}${layout.unit}`;
    const property = writeSettingsProperty({ indent, key, layout, value });
    const open = parent.offset + 1;
    const close = readTextSpanEnd(parent) - 1;
    const offset = open + text.slice(open, close).trimEnd().length;
    return spliceText({
        inserted: `${layout.eol}${indent}${property}${layout.eol}${outer}`,
        span: { length: close - offset, offset },
        text,
    });
}
function findPlace({ after, lineEnd, text, }) {
    const beside = text.slice(after, lineEnd).replaceAll(commentOnLine, '');
    if (beside.includes(commentOpen)) {
        return after;
    }
    return lineEnd;
}
function skipComma(text, end) {
    const found = findSettingsComma(text, end);
    if (found === undefined) {
        return end;
    }
    return found + comma.length;
}
function addLine({ after, end, line, lineEnd, text, }) {
    const place = findPlace({ after, lineEnd, text });
    if (after === end) {
        return insertText(insertText(text, place, line), end, comma);
    }
    return insertText(text, place, `${line}${comma}`);
}
function readNextStart(parent, { offset }) {
    const next = parent.children?.find((child) => child.offset > offset);
    return next?.offset ?? readTextSpanEnd(parent);
}
function addAfter(previous, { key, parent, text, value }) {
    const layout = readSettingsLayout(text);
    const indent = readTextIndent(text, previous.offset);
    const property = writeSettingsProperty({ indent, key, layout, value });
    const end = readTextSpanEnd(previous);
    const after = skipComma(text, end);
    const lineEnd = after + text.slice(after).search(lineBreak);
    if (lineEnd < after || lineEnd >= readNextStart(parent, previous)) {
        return insertText(text, end, `, ${property}`);
    }
    const line = `${layout.eol}${indent}${property}`;
    return addLine({ after, end, line, lineEnd, text });
}
function addFirst({ offset }, { key, parent, text, value }) {
    const layout = readSettingsLayout(text);
    const indent = readTextIndent(text, offset);
    const property = writeSettingsProperty({ indent, key, layout, value });
    const after = parent.offset + 1;
    const lineEnd = after + text.slice(after).search(lineBreak);
    if (lineEnd < after || lineEnd >= offset) {
        return insertText(text, offset, `${property}, `);
    }
    const place = findPlace({ after, lineEnd, text });
    return insertText(text, place, `${layout.eol}${indent}${property}${comma}`);
}
export function addSettingsProperty(options) {
    const first = options.parent.children?.at(0);
    if (first === undefined) {
        return addToEmpty(options);
    }
    const { previous } = options;
    if (previous === undefined) {
        return addFirst(first, options);
    }
    return addAfter(previous, options);
}
