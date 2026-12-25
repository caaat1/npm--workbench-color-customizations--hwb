import { registry } from "../../../registry/const.js";
import { writeRegistryId } from "../../../registry/id/write/function.js";
export const workbenchColorCustomizationsRegistry = new Map(registry.flatMap(([group, entries]) => entries.map(({ name, requiresTransparency }) => [
    writeRegistryId({ group, name }),
    requiresTransparency,
])));
