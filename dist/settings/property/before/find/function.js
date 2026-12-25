import { compareText } from "../../../../text/compare/function.js";
export function findSettingsPropertyBefore(parent, key) {
    return parent.children?.findLast(({ children }) => {
        const name = children?.at(0)?.value;
        return typeof name === 'string' && compareText(name, key) < 0;
    });
}
