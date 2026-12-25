import type { SettingsLayout } from '../../layout/type.ts';
type SettingsValueWriteOptions = {
    readonly indent: string;
    readonly layout: SettingsLayout;
    readonly value: unknown;
};
export declare function writeSettingsValue({ indent, layout: { eol, unit }, value, }: SettingsValueWriteOptions): string;
export {};
