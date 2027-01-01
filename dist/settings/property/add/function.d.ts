import type { TextSpan } from '../../../text/span/type.ts';
import type { SettingsObject } from '../../object/type.ts';
type SettingsPropertyAddOptions = Readonly<{
    key: string;
    parent: SettingsObject;
    previous: TextSpan | undefined;
    text: string;
    value: unknown;
}>;
export declare function addSettingsProperty(options: SettingsPropertyAddOptions): string;
export {};
