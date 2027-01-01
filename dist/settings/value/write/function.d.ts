import type { SettingsLayout } from '../../layout/type.ts';
type SettingsValueWriteOptions = Readonly<{
    indent: string;
    layout: SettingsLayout;
    value: unknown;
}>;
export declare function writeSettingsValue({ indent, layout: { eol, unit }, value, }: SettingsValueWriteOptions): string;
export {};
