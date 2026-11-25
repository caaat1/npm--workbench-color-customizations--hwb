import type { CliRun } from './type.ts';
type CliRunOptions = {
    readonly argv: readonly string[];
    readonly cwd: string;
};
export declare function runCli({ argv, cwd }: CliRunOptions): Promise<CliRun>;
export {};
