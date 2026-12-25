import type { SettingsLayout } from '../../layout/type.ts';
type SettingsPropertyWriteOptions = {
    readonly indent: string;
    readonly key: string;
    readonly layout: SettingsLayout;
    readonly value: unknown;
};
export declare function writeSettingsProperty({ indent, key, layout: { eol, unit }, value, }: SettingsPropertyWriteOptions): string;
export {};
