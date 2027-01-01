import { type Decision } from '@fibber/eslint-config-taut';
type PaletteDecisionBuildOptions = Readonly<{
    files?: readonly string[];
}>;
export declare function buildPaletteDecision({ files, }?: PaletteDecisionBuildOptions): Decision[];
export {};
