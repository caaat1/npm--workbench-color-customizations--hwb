import type { Hwb } from '../../../hwb/class.ts';
type SlideColourWriteOptions = Readonly<{
    colour: Hwb;
    file: string;
    id: string;
}>;
export declare function writeSlideColour({ colour, file, id, }: SlideColourWriteOptions): Promise<undefined>;
export {};
