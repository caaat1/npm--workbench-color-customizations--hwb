import type { Hwb } from '../../../hwb/class.ts';
type SlidePageWriteOptions = {
    readonly colour: Hwb;
    readonly id: string;
    readonly original: Hwb;
};
export declare function writeSlidePage({ colour, id, original, }: SlidePageWriteOptions): string;
export {};
