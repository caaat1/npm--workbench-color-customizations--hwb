import type { CliRun } from '../run/type.ts';
type CliInitOptions = Readonly<{
    cwd: string;
    palette: string;
}>;
export declare function runInit({ cwd, palette, }: CliInitOptions): Promise<CliRun>;
export {};
