jest.mock("@woowacourse/mission-utils", () => ({
  Random: { pickUniqueNumbersInRange: jest.fn() },
  Console: { print: jest.fn(), readLineAsync: jest.fn() },
}));
import { Console } from "@woowacourse/mission-utils";
import { askValidAmount, askValidWinning, askValidBonus, parseAmount, parseWinning, parseBonus } from "../src/service/validator/index.js";

describe("askValid* 재입력 루프", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("askValidAmount: 잘못된 입력 → 올바른 입력", async () => {
    let calls = 0;
    const setAmount = async () => {
      calls += 1;
      return calls === 1 ? "6" : "7000";
    };
    const amount = await askValidAmount(setAmount, parseAmount);
    expect(Console.print).toHaveBeenCalledWith(expect.stringContaining("[ERROR]"));
    expect(amount).toBe(7000);
  });

  test("askValidWinning: 빈줄 후 올바른 6개까지 재입력", async () => {
    let calls = 0;
    const setWinning = async () => {
      calls += 1;
      return calls === 1 ? "1,2,3,4,5,6,7" : "1,2,3,4,5,6";
    };
    const win = await askValidWinning(setWinning, parseWinning);
    expect(Console.print).toHaveBeenCalledWith("");
    expect(Console.print).toHaveBeenCalledWith(expect.stringContaining("[ERROR]"));
    expect(win).toEqual([1,2,3,4,5,6]);
  });

  test("askValidBonus: 중복 → 정상", async () => {
    const winning = [1,2,3,4,5,6];
    let calls = 0;
    const setBonus = async () => {
      calls += 1;
      return { bonusNumber: calls === 1 ? "6" : "7", winning };
    };
    const b = await askValidBonus(setBonus, parseBonus, winning);
    expect(Console.print).toHaveBeenCalledWith(expect.stringContaining("[ERROR]"));
    expect(b).toBe(7);
  });
});