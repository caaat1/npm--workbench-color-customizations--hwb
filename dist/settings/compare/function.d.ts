import type { SettingsCompare } from './type.ts';
type SettingsCompareOptions = Readonly<{
    actual: Readonly<Record<string, unknown>>;
    expected: Readonly<Record<string, string>>;
}>;
export declare function compareSettings({ actual, expected, }: SettingsCompareOptions): SettingsCompare;
export {};
