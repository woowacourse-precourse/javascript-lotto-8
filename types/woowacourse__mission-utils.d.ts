declare module "@woowacourse/mission-utils" {
  export const Console: {
    readLineAsync(prompt?: string): Promise<string>;
    print(message: string): void;
  };

  export const Random: {
    pickNumberInRange(minInclusive: number, maxInclusive: number): number;
    pickUniqueNumbersInRange(
      minInclusive: number,
      maxInclusive: number,
      count: number
    ): number[];
  };
}
