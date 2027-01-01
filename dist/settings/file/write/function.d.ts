type SettingsFileWriteOptions = Readonly<{
    file: string;
    flag?: 'r+' | 'w';
    text: string;
}>;
export declare function writeSettingsFile({ file, flag, text, }: SettingsFileWriteOptions): Promise<undefined>;
export {};
