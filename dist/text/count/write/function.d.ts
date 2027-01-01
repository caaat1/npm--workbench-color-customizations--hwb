type CountWriteOptions = Readonly<{
    count: number;
    noun: string;
}>;
export declare function writeCount({ count, noun }: CountWriteOptions): string;
export {};
