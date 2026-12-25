type SettingsFileWriteOptions = {
    readonly file: string;
    readonly text: string;
};
export declare function writeSettingsFile({ file, text, }: SettingsFileWriteOptions): Promise<undefined>;
export {};
