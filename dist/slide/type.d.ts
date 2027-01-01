import type { Hwb } from '../hwb/class.ts';
export type Slide = Readonly<{
    file: string;
    id: string;
    original: Hwb;
}>;
