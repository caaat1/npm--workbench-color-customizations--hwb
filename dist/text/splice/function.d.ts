import type { TextSpan } from '../span/type.ts';
type TextSpliceOptions = Readonly<{
    inserted: string;
    span: TextSpan;
    text: string;
}>;
export declare function spliceText({ inserted, span: { length, offset }, text, }: TextSpliceOptions): string;
export {};
