import { Hwb } from '../../../hwb/class.ts';
import type { SlidePageChannel } from '../channel/type.ts';
type SlideMoveOptions = Readonly<{
    channel: SlidePageChannel;
    colour: Hwb;
    value: number;
}>;
export declare function moveSlide(options: SlideMoveOptions): Hwb;
export {};
