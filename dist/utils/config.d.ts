declare class Config {
    private readonly envConfig;
    constructor(filePath: string);
    get(key: string): any;
    getNumber(key: string): number;
}
export declare const CONFIG: Config;
export {};
