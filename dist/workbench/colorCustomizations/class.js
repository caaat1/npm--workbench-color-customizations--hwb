import { Hwb } from "../../hwb/class.js";
import { compareText } from "../../text/compare/function.js";
import { writeCount } from "../../text/count/write/function.js";
import { workbenchColorCustomizationsRegistry } from "./registry/const.js";
function isGroup(value) {
    return typeof value === 'object' && value?.constructor === Object;
}
function listColour(init) {
    return Object.entries(init).flatMap(([key, value]) => {
        if (isGroup(value)) {
            return Object.entries(value).map(([name, leaf]) => [
                `${key}.${name}`,
                leaf,
            ]);
        }
        return [[key, value]];
    });
}
function checkColour([id, value]) {
    const registry = workbenchColorCustomizationsRegistry;
    if (!registry.has(id)) {
        return [`${id} is no VS Code colour`];
    }
    if (!(value instanceof Hwb)) {
        return [`${id} is no Hwb colour`];
    }
    const requiresTransparency = registry.get(id) ?? false;
    if (requiresTransparency && value.alpha === 1) {
        return [`${id} needs transparency: give it an alpha below 1`];
    }
    return [];
}
function isValid(colour) {
    const [, value] = colour;
    return value instanceof Hwb;
}
function compareId([left], [right]) {
    return compareText(left, right);
}
export class WorkbenchColorCustomizations {
    #settings;
    constructor(init) {
        const colours = listColour(init);
        const problems = colours.flatMap((colour) => checkColour(colour));
        if (problems.length > 0) {
            throw new AggregateError(problems.map((problem) => new TypeError(problem)), [
                `the colour customizations have ${writeCount({
                    count: problems.length,
                    noun: 'problem',
                })}:`,
                ...problems.map((problem) => `  ${problem}`),
            ].join('\n'));
        }
        this.#settings = Object.freeze(Object.fromEntries(colours
            .filter((colour) => isValid(colour))
            .toSorted(compareId)
            .map(([id, colour]) => [id, colour.toHex()])));
        Object.freeze(this);
    }
    toJSON() {
        return this.#settings;
    }
    toSettings() {
        return this.#settings;
    }
}
