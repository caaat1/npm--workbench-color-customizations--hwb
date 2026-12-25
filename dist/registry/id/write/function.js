import { registryGroupBase } from "../../group/base/const.js";
export function writeRegistryId({ group, name, }) {
    if (group === registryGroupBase) {
        return name;
    }
    return `${group}.${name}`;
}
