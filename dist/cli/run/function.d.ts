import type { CliRun } from './type.ts';
type CliRunOptions = Readonly<{
    argv: readonly string[];
    cwd: string;
}>;
export declare function runCli({ argv, cwd }: CliRunOptions): Promise<CliRun>;
export {};
