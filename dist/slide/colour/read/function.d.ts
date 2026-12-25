import { Hwb } from '../../../hwb/class.ts';
type SlideColourReadOptions = {
    readonly file: string;
    readonly id: string;
};
export declare function readSlideColour({ file, id, }: SlideColourReadOptions): Promise<Hwb>;
export {};
