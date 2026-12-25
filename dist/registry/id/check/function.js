import { registry } from "../../const.js";
import { writeRegistryId } from "../write/function.js";
export function isRegistryId(id) {
    return registry.some(([group, entryList]) => entryList.some(({ name }) => writeRegistryId({ group, name }) === id));
}
