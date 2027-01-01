import type { TextSpan } from '../../text/span/type.ts';
type SettingsObjectChildren = Readonly<{
    children?: readonly TextSpan[];
}>;
export type SettingsObject = SettingsObjectChildren & TextSpan;
export {};
