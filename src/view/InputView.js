import { Console } from "@woowacourse/mission-utils";
import { LOTTO, MSG, ERR } from "../constants/Const.js";

class InputView {
  static async readPurchaseAmount() {
    while (true) {
      Console.print(MSG.PROMPT_PURCHASE);
      const raw = await Console.readLineAsync();
      const n = Number(raw?.trim());
      if (!Number.isInteger(n) || n < LOTTO.PRICE || n % LOTTO.PRICE !== 0) {
        Console.print(ERR.AMOUNT);
        continue;
      }
      return n;
    }
  }

  static parseCommaNumbers(str) {
    if (typeof str !== "string") return null;
    const parts = str
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    if (parts.length !== LOTTO.SIZE) return null;
    const nums = parts.map((p) => Number(p));
    if (nums.some((n) => !Number.isInteger(n))) return null;
    return nums;
  }

  static #validateWinningRange(nums) {
    for (const n of nums) {
      if (n < LOTTO.MIN || n > LOTTO.MAX) {
        throw new Error(ERR.RANGE);
      }
    }
  }

  static #validateWinningNoDup(nums) {
    if (new Set(nums).size !== LOTTO.SIZE) {
      throw new Error(ERR.DUP);
    }
  }

  static async readWinningNumbers() {
    while (true) {
      Console.print(MSG.PROMPT_WINNING);
      const raw = await Console.readLineAsync();
      const nums = InputView.parseCommaNumbers(raw);
      if (!nums) {
        Console.print(ERR.RANGE);
        continue;
      }
      try {
        InputView.#validateWinningRange(nums);
        InputView.#validateWinningNoDup(nums);
        return new Set(nums);
      } catch (e) {
        Console.print(e.message);
      }
    }
  }

  static async readBonusNumber(winningSet) {
    while (true) {
      Console.print(MSG.PROMPT_BONUS);
      const raw = await Console.readLineAsync();
      const n = Number(raw?.trim());
      if (!Number.isInteger(n) || n < LOTTO.MIN || n > LOTTO.MAX) {
        Console.print(ERR.RANGE);
        continue;
      }
      if (winningSet.has(n)) {
        Console.print(ERR.BONUS_DUP);
        continue;
      }
      return n;
    }
  }
}

export default InputView;
