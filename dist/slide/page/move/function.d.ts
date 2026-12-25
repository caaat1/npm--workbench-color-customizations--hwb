import { Hwb } from '../../../hwb/class.ts';
import type { SlidePageChannel } from '../channel/type.ts';
type SlideMoveOptions = {
    readonly channel: SlidePageChannel;
    readonly colour: Hwb;
    readonly value: number;
};
export declare function moveSlide(options: SlideMoveOptions): Hwb;
export {};
