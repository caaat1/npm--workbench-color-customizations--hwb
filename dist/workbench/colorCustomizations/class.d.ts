import type { WorkbenchColorCustomizationsInit } from './init/type.ts';
export declare class WorkbenchColorCustomizations {
    #private;
    constructor(init: WorkbenchColorCustomizationsInit);
    toJSON(): Readonly<Record<string, string>>;
    toSettings(): Readonly<Record<string, string>>;
}
