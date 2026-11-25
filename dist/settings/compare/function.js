import { compareText } from "../../text/compare/function.js";
function listSorted(ids) {
    return ids.toSorted((left, right) => compareText(left, right));
}
export function compareSettings({ actual, expected, }) {
    const found = new Map(Object.entries(actual));
    const wanted = new Map(Object.entries(expected));
    const ids = wanted.keys().toArray();
    return {
        added: listSorted(ids.filter((id) => !found.has(id))),
        changed: listSorted(ids.filter((id) => found.has(id) && found.get(id) !== wanted.get(id))),
        removed: listSorted(found
            .keys()
            .filter((id) => !wanted.has(id))
            .toArray()),
    };
}
