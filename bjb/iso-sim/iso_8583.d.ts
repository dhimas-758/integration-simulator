// file: iso_8583.d.ts
declare module 'iso_8583' {
  export default class ISO8583 {
    constructor(data?: Buffer);
    getMsg(): Buffer;
    getIsoJSON(data: Buffer): Record<string, string>;
    getMTI(): string;
    getBitMap(): string;
    setMti(mti: string): void;
    set(field: number, value: string): void;
    getField(field: number): string;
  }
}
