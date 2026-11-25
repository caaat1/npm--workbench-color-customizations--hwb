export declare class Hwb {
    #private;
    readonly blackness: number;
    readonly hue: number;
    readonly whiteness: number;
    constructor(hue: number, whiteness: number, blackness: number);
    get alpha(): number;
    static fromHex(hex: string): Hwb;
    toHex(): string;
    toString(): string;
    withAlpha(alpha: number): Hwb;
}
