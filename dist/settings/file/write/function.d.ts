type SettingsFileWriteOptions = {
    readonly file: string;
    readonly flag?: 'r+' | 'w';
    readonly text: string;
};
export declare function writeSettingsFile({ file, flag, text, }: SettingsFileWriteOptions): Promise<undefined>;
export {};
