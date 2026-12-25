import type { Hwb } from '../../../hwb/class.ts';
type SlideColourWriteOptions = {
    readonly colour: Hwb;
    readonly file: string;
    readonly id: string;
};
export declare function writeSlideColour({ colour, file, id, }: SlideColourWriteOptions): Promise<undefined>;
export {};
