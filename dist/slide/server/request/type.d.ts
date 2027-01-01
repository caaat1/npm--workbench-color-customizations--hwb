export type SlideServerRequest = Readonly<{
    authority: string;
    host: string | undefined;
    method: string | undefined;
    origin: string | undefined;
    readBody: () => Promise<string>;
    url: string | undefined;
}>;
