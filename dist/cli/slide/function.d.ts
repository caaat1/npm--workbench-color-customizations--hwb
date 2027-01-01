import type { CliRun } from '../run/type.ts';
type CliSlideOptions = Readonly<{
    cwd: string;
    id: string;
}>;
export declare function runSlide({ cwd, id }: CliSlideOptions): Promise<CliRun>;
export {};
