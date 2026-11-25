import { type Decision } from '@fibber/eslint-config-taut';
type PaletteDecisionBuildOptions = {
    readonly files?: readonly string[];
};
export declare function buildPaletteDecision({ files, }?: PaletteDecisionBuildOptions): Decision[];
export {};
