import type { Slide } from '../../../type.ts';
import type { SlideServerRequest } from '../../request/type.ts';
import type { SlideServerReply } from '../type.ts';
type SlideServerReplyReadOptions = Readonly<{
    request: SlideServerRequest;
    slide: Slide;
}>;
export declare function readSlideServerReply(options: SlideServerReplyReadOptions): Promise<SlideServerReply>;
export {};
