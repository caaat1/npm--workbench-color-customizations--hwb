type SettingsBlockAddOptions = {
    readonly settings: Readonly<Record<string, string>>;
    readonly text: string;
};
export declare function addSettingsBlock({ settings, text, }: SettingsBlockAddOptions): string;
export {};
