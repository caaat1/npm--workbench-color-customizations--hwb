import { readTextIndent } from "../../../text/indent/read/function.js";
import { readTextSpanEnd } from "../../../text/span/end/read/function.js";
import { spliceText } from "../../../text/splice/function.js";
import { findSettingsComma } from "../../comma/find/function.js";
import { readSettingsLayout } from "../../layout/read/function.js";
import { writeSettingsProperty } from "../write/function.js";
const comma = ',';
const commentClose = '*/';
const commentLine = '//';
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
    const beside = text.slice(after, lineEnd);
    const isCommentOpen = beside.lastIndexOf(commentOpen) > beside.lastIndexOf(commentClose);
    if (isCommentOpen && !beside.includes(commentLine)) {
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
function addAfter(previous, { key, parent, text, value }) {
    const layout = readSettingsLayout(text);
    const indent = readTextIndent(text, previous.offset);
    const property = writeSettingsProperty({ indent, key, layout, value });
    const end = readTextSpanEnd(previous);
    const after = skipComma(text, end);
    const lineEnd = after + text.slice(after).search(lineBreak);
    if (lineEnd < after || lineEnd >= readTextSpanEnd(parent)) {
        return insertText(text, end, `, ${property}`);
    }
    const line = `${layout.eol}${indent}${property}`;
    return addLine({ after, end, line, lineEnd, text });
}
export function addSettingsProperty(options) {
    const previous = options.parent.children?.at(-1);
    if (previous === undefined) {
        return addToEmpty(options);
    }
    return addAfter(previous, options);
}
