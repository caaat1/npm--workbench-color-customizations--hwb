type PaletteWriteOptions = {
    readonly settings: Readonly<Record<string, unknown>>;
    readonly specifier: string;
};
export declare function writePalette({ settings, specifier, }: PaletteWriteOptions): string;
export {};
