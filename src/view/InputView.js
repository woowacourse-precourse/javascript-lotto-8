import { Console } from "@woowacourse/mission-utils";

class InputView {
  static async readPurchaseAmount() {
    while (true) {
      Console.print("구입금액을 입력해 주세요.");
      const raw = await Console.readLineAsync();
      const n = Number(raw?.trim());
      if (!Number.isInteger(n) || n < 1000 || n % 1000 !== 0) {
        Console.print(
          "[ERROR] 구입 금액은 1,000원 단위의 양의 정수여야 합니다."
        );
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
    if (parts.length !== 6) return null;
    const nums = parts.map((p) => Number(p));
    if (nums.some((n) => !Number.isInteger(n))) return null;
    return nums;
  }

  static #validateWinningRange(nums) {
    for (const n of nums) {
      if (n < 1 || n > 45) {
        throw new Error("[ERROR] 로또 번호는 1부터 45 사이의 숫자여야 합니다.");
      }
    }
  }

  static #validateWinningNoDup(nums) {
    if (new Set(nums).size !== 6) {
      throw new Error("[ERROR] 로또 번호는 중복될 수 없습니다.");
    }
  }

  static async readWinningNumbers() {
    while (true) {
      Console.print("당첨 번호를 입력해 주세요.");
      const raw = await Console.readLineAsync();
      const nums = InputView.parseCommaNumbers(raw);
      if (!nums) {
        Console.print("[ERROR] 로또 번호는 1부터 45 사이의 숫자여야 합니다.");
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
      Console.print("보너스 번호를 입력해 주세요.");
      const raw = await Console.readLineAsync();
      const n = Number(raw?.trim());
      if (!Number.isInteger(n) || n < 1 || n > 45) {
        Console.print("[ERROR] 로또 번호는 1부터 45 사이의 숫자여야 합니다.");
        continue;
      }
      if (winningSet.has(n)) {
        Console.print("[ERROR] 보너스 번호는 당첨 번호와 중복될 수 없습니다.");
        continue;
      }
      return n;
    }
  }
}

export default InputView;
