import type { CliRun } from '../run/type.ts';
type CliSlideOptions = {
    readonly cwd: string;
    readonly id: string;
};
export declare function runSlide({ cwd, id }: CliSlideOptions): Promise<CliRun>;
export {};
