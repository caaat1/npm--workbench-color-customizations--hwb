export type CliRun = Readonly<{
    code: number;
    done?: Promise<undefined>;
    output: string;
}>;
