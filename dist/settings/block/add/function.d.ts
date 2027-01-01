type SettingsBlockAddOptions = Readonly<{
    settings: Readonly<Record<string, string>>;
    text: string;
}>;
export declare function addSettingsBlock({ settings, text, }: SettingsBlockAddOptions): string;
export {};
