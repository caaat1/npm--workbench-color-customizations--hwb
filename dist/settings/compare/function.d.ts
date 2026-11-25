import type { SettingsCompare } from './type.ts';
type SettingsCompareOptions = {
    readonly actual: Readonly<Record<string, unknown>>;
    readonly expected: Readonly<Record<string, string>>;
};
export declare function compareSettings({ actual, expected, }: SettingsCompareOptions): SettingsCompare;
export {};
