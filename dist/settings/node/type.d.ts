export type SettingsNode = Readonly<{
    children?: readonly SettingsNode[];
    length: number;
    offset: number;
    value?: unknown;
}>;
