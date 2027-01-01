import type { SettingsLayout } from '../../layout/type.ts';
type SettingsPropertyWriteOptions = Readonly<{
    indent: string;
    key: string;
    layout: SettingsLayout;
    value: unknown;
}>;
export declare function writeSettingsProperty({ indent, key, layout, value, }: SettingsPropertyWriteOptions): string;
export {};
