export declare class Hwb {
    #private;
    readonly blackness: number;
    readonly hue: number;
    readonly whiteness: number;
    constructor(hue: number, whiteness: number, blackness: number);
    get alpha(): number;
    static fromHex(hex: string): Hwb;
    blacken(points: number): Hwb;
    rotate(degrees: number): Hwb;
    toHex(): string;
    toString(): string;
    whiten(points: number): Hwb;
    withAlpha(alpha: number): Hwb;
}
