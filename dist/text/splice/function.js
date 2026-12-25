export function spliceText({ inserted, span: { length, offset }, text, }) {
    return `${text.slice(0, offset)}${inserted}${text.slice(offset + length)}`;
}
