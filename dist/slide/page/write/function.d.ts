import type { Hwb } from '../../../hwb/class.ts';
type SlidePageWriteOptions = Readonly<{
    colour: Hwb;
    id: string;
    original: Hwb;
}>;
export declare function writeSlidePage({ colour, id, original, }: SlidePageWriteOptions): string;
export {};
