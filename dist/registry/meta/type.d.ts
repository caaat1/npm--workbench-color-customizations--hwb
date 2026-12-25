import type { RegistryMetaSource } from './source/type.ts';
export type RegistryMeta = {
    readonly lastVerified: string;
    readonly source: RegistryMetaSource;
};
