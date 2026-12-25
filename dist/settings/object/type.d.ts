import type { TextSpan } from '../../text/span/type.ts';
type SettingsObjectChildren = {
    readonly children?: readonly TextSpan[];
};
export type SettingsObject = SettingsObjectChildren & TextSpan;
export {};
