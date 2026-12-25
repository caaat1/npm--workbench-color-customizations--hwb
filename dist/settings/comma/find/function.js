import { createScanner } from 'jsonc-parser';
export function findSettingsComma(text, offset) {
    const scanner = createScanner(text, true);
    scanner.setPosition(offset);
    scanner.scan();
    const found = scanner.getTokenOffset();
    if (text.startsWith(',', found)) {
        return found;
    }
    return undefined;
}
