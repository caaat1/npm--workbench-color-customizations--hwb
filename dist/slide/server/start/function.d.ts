import { type Server } from 'node:http';
type SlideServerStartOptions = {
    readonly file: string;
    readonly id: string;
};
type SlideServer = {
    readonly done: Promise<undefined>;
    readonly server: Server;
    readonly url: string;
};
export declare function startSlideServer({ file, id, }: SlideServerStartOptions): Promise<SlideServer>;
export {};
