type SettingsWriteOptions = Readonly<{
    settings: Readonly<Record<string, string>>;
    text: string;
}>;
export declare function writeSettings({ settings, text, }: SettingsWriteOptions): string;
export {};
