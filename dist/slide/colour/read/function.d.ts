import { Hwb } from '../../../hwb/class.ts';
type SlideColourReadOptions = Readonly<{
    file: string;
    id: string;
}>;
export declare function readSlideColour({ file, id, }: SlideColourReadOptions): Promise<Hwb>;
export {};
