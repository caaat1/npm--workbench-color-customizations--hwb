import type { Hwb } from '../../../hwb/class.ts';
type SettingsColourWriteOptions = Readonly<{
    colour: Hwb;
    id: string;
    text: string;
}>;
export declare function writeSettingsColour({ colour, id, text, }: SettingsColourWriteOptions): string;
export {};
