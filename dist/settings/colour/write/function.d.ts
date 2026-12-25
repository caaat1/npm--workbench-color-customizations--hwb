import type { Hwb } from '../../../hwb/class.ts';
type SettingsColourWriteOptions = {
    readonly colour: Hwb;
    readonly id: string;
    readonly text: string;
};
export declare function writeSettingsColour({ colour, id, text, }: SettingsColourWriteOptions): string;
export {};
