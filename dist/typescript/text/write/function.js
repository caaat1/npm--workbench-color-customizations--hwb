const patternEscape = /\\./gv;
function countQuote(text, quote) {
    return text.split(quote).length - 1;
}
function writeEscape(pair) {
    if (pair === String.raw `\"`) {
        return '"';
    }
    return pair;
}
export function writeTypescriptText(text) {
    const double = JSON.stringify(text);
    if (countQuote(text, "'") > countQuote(text, '"')) {
        return double;
    }
    const body = double
        .slice(1, -1)
        .replaceAll(patternEscape, (pair) => writeEscape(pair))
        .replaceAll("'", () => String.raw `\'`);
    return `'${body}'`;
}
