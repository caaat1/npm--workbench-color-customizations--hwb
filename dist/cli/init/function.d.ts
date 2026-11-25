import type { CliRun } from '../run/type.ts';
type CliInitOptions = {
    readonly cwd: string;
    readonly palette: string;
};
export declare function runInit({ cwd, palette, }: CliInitOptions): Promise<CliRun>;
export {};
