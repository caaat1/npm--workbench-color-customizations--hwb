import { stripComments } from 'jsonc-parser';
export function fillSettingsEmpty(text) {
    if (stripComments(text).trim() === '') {
        return `{}${text}`;
    }
    return text;
}
