import {
  countMatches,
  determineRank,
  winningResult,
  getReturnRate,
} from "../src/Rank.js";
import Lotto from "../src/Lotto.js";

describe("Rank", () => {
  test("countMatches", () => {
    expect(countMatches([1, 2, 3], new Set([1, 2, 3, 4, 5, 6]))).toBe(3);
  });

  test("determineRank", () => {
    expect(determineRank(6, false)).toBe("FIRST");
    expect(determineRank(5, true)).toBe("SECOND");
    expect(determineRank(5, false)).toBe("THIRD");
    expect(determineRank(4, false)).toBe("FOURTH");
    expect(determineRank(3, false)).toBe("FIFTH");
    expect(determineRank(2, false)).toBeNull();
  });

  test("winningResult", () => {
    const lottoArray = [
      new Lotto([1, 2, 3, 4, 5, 6]),
      new Lotto([1, 2, 3, 4, 5, 7]),
      new Lotto([1, 2, 3, 4, 5, 8]),
      new Lotto([1, 2, 3, 4, 9, 10]),
      new Lotto([1, 2, 3, 11, 12, 13]),
      new Lotto([1, 2, 14, 15, 16, 17]),
    ];
    const { counts, winningAmount } = winningResult(
      lottoArray,
      [1, 2, 3, 4, 5, 6],
      7
    );
    expect(counts).toEqual({
      FIRST: 1,
      SECOND: 1,
      THIRD: 1,
      FOURTH: 1,
      FIFTH: 1,
    });
    expect(winningAmount).toBeGreaterThan(0);
  });

  test("getReturnRate", () => {
    expect(getReturnRate(5000, 1)).toBe(500);
  });
});
