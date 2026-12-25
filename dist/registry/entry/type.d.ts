export type RegistryEntry = {
    readonly defaultAlpha?: string | undefined;
    readonly deprecationMessage?: string | undefined;
    readonly description?: string | undefined;
    readonly name: string;
    readonly requiresTransparency: boolean;
};
