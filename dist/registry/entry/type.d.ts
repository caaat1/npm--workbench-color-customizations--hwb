export type RegistryEntry = Readonly<{
    defaultAlpha?: string | undefined;
    deprecationMessage?: string | undefined;
    description?: string | undefined;
    name: string;
    requiresTransparency: boolean;
}>;
