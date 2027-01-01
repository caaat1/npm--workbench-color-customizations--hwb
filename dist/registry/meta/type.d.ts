import type { RegistryMetaSource } from './source/type.ts';
export type RegistryMeta = Readonly<{
    lastVerified: string;
    source: RegistryMetaSource;
}>;
