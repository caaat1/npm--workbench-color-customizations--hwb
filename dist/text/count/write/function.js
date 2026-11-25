export function writeCount({ count, noun }) {
    if (count === 1) {
        return `1 ${noun}`;
    }
    return `${String(count)} ${noun}s`;
}
