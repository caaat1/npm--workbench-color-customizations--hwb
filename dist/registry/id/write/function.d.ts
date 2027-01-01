type RegistryIdWriteOptions = Readonly<{
    group: string;
    name: string;
}>;
export declare function writeRegistryId({ group, name, }: RegistryIdWriteOptions): string;
export {};
