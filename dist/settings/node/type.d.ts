export type SettingsNode = {
    readonly children?: readonly SettingsNode[];
    readonly length: number;
    readonly offset: number;
    readonly value?: unknown;
};
