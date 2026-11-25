type SettingsWriteOptions = {
    readonly settings: Readonly<Record<string, string>>;
    readonly text: string;
};
export declare function writeSettings({ settings, text, }: SettingsWriteOptions): string;
export {};
