type MessageIdOption = Readonly<{
    id: string;
}>;
type MessageStartOption = MessageIdOption & Readonly<{
    url: string;
}>;
export declare const message: {
    readonly cli: {
        readonly slideIdUnknown: ({ id }: MessageIdOption) => string;
        readonly slideStart: ({ id, url }: MessageStartOption) => string;
    };
    readonly error: {
        readonly slideColourUnset: ({ id }: MessageIdOption) => string;
    };
    readonly page: {
        readonly blackness: "Blackness";
        readonly file: "settings.json";
        readonly hex: "Hex";
        readonly hue: "Hue";
        readonly note: "Written to settings.json only. If a palette generates that file,\ncopy the palette value into it to keep the colour.";
        readonly palette: "Palette";
        readonly reset: "Reset";
        readonly status: {
            readonly offline: "Not saved: the server has stopped.";
            readonly saved: "Saved";
            readonly saving: "Saving…";
        };
        readonly whiteness: "Whiteness";
    };
};
export {};
