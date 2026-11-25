import type { CliCommand } from '../type.ts';
type CliCommandReadOptions = {
    readonly cwd: string;
    readonly palette: string;
};
export declare function readCliCommand({ cwd, palette, }: CliCommandReadOptions): Promise<CliCommand>;
export {};
