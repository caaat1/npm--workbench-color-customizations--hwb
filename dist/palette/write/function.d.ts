type PaletteWriteOptions = Readonly<{
    settings: Readonly<Record<string, unknown>>;
    specifier: string;
}>;
export declare function writePalette({ settings, specifier, }: PaletteWriteOptions): string;
export {};
