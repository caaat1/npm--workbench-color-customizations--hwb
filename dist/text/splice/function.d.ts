import type { TextSpan } from '../span/type.ts';
type TextSpliceOptions = {
    readonly inserted: string;
    readonly span: TextSpan;
    readonly text: string;
};
export declare function spliceText({ inserted, span: { length, offset }, text, }: TextSpliceOptions): string;
export {};
