import type { SettingsCompare } from '../../settings/compare/type.ts';
export type CliCommand = {
    readonly compare: SettingsCompare;
    readonly count: string;
    readonly file: string;
    readonly settings: Readonly<Record<string, string>>;
    readonly text: string;
};
