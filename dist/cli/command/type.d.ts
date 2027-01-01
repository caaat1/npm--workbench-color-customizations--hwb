import type { SettingsCompare } from '../../settings/compare/type.ts';
export type CliCommand = Readonly<{
    compare: SettingsCompare;
    count: string;
    file: string;
    settings: Readonly<Record<string, string>>;
    text: string;
}>;
