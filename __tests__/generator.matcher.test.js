jest.mock("@woowacourse/mission-utils", () => ({
  Random: { pickUniqueNumbersInRange: jest.fn() },
  Console: { print: jest.fn(), readLineAsync: jest.fn() },
}));

import { Random } from "@woowacourse/mission-utils";
import { generator, generateTickets } from "../src/service/generator.js";
import { compareNumbers, compareTickets, PRIZES } from "../src/service/matcher.js";
import Lotto from "../src/Lotto.js";

describe("generator & matcher", () => {
  beforeEach(() => {
    Random.pickUniqueNumbersInRange.mockReset();
  });

  test("generator: Random으로 생성한 6개 숫자로 Lotto를 만든다", () => {
    Random.pickUniqueNumbersInRange.mockReturnValue([1,2,3,4,5,6]);
    const t = generator();
    expect(t.getNumbers()).toEqual([1,2,3,4,5,6]);
  });

  test("generateTickets: count만큼 Lotto를 만든다", () => {
    Random.pickUniqueNumbersInRange.mockReturnValue([1,2,3,4,5,6]);
    const tickets = generateTickets(3);
    expect(tickets).toHaveLength(3);
  });

  test.each([
    { nums: [1,2,3,4,5,6], win: [1,2,3,4,5,6], bonus: 7, expected: "result1" },
    { nums: [1,2,3,4,5,7], win: [1,2,3,4,5,6], bonus: 7, expected: "result2" },
    { nums: [1,2,3,4,5,8], win: [1,2,3,4,5,6], bonus: 7, expected: "result3" },
    { nums: [1,2,3,4,9,10], win: [1,2,3,4,5,6], bonus: 7, expected: "result4" },
    { nums: [1,2,3,11,12,13], win: [1,2,3,4,5,6], bonus: 7, expected: "result5" },
    { nums: [1,2,14,15,16,17], win: [1,2,3,4,5,6], bonus: 7, expected: null },
  ])("compareNumbers 케이스: $expected", ({ nums, win, bonus, expected }) => {
    expect(compareNumbers(nums, win, bonus)).toBe(expected);
  });

  test("compareTickets: 티켓 모음을 채점해 counts와 PRIZES를 돌려준다", () => {
    const tickets = [
      new Lotto([1,2,3,4,5,6]),
      new Lotto([1,2,3,4,5,7]),
      new Lotto([10,11,12,13,14,15]),
    ];
    const stats = compareTickets(tickets, [1,2,3,4,5,6], 7);
    expect(stats.counts).toEqual({
      result1: 1, result2: 1, result3: 0, result4: 0, result5: 0,
    });
    expect(stats.prizes).toBe(PRIZES);
  });
});