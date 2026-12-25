export type CliRun = {
    readonly code: number;
    readonly done?: Promise<undefined>;
    readonly output: string;
};
