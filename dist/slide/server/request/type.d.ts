export type SlideServerRequest = {
    readonly authority: string;
    readonly host: string | undefined;
    readonly method: string | undefined;
    readonly origin: string | undefined;
    readonly readBody: () => Promise<string>;
    readonly url: string | undefined;
};
