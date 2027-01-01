import type { CliCommand } from '../type.ts';
type CliCommandReadOptions = Readonly<{
    cwd: string;
    palette: string;
}>;
export declare function readCliCommand({ cwd, palette, }: CliCommandReadOptions): Promise<CliCommand>;
export {};
