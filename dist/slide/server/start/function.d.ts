import { type Server } from 'node:http';
type SlideServerStartOptions = Readonly<{
    file: string;
    id: string;
}>;
type SlideServer = Readonly<{
    done: Promise<undefined>;
    server: Server;
    url: string;
}>;
export declare function startSlideServer({ file, id, }: SlideServerStartOptions): Promise<SlideServer>;
export {};
