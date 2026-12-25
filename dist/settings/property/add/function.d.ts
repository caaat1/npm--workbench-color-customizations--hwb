import type { SettingsObject } from '../../object/type.ts';
type SettingsPropertyAddOptions = {
    readonly key: string;
    readonly parent: SettingsObject;
    readonly text: string;
    readonly value: unknown;
};
export declare function addSettingsProperty(options: SettingsPropertyAddOptions): string;
export {};
