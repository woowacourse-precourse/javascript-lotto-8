import { Console } from "@woowacourse/mission-utils";

export async function askValidAmount(setAmount, parseAmount) {
  while (true) {
    try {
      const raw = await setAmount();
      return parseAmount(raw);
    } catch (e) {
      Console.print(`[ERROR] ${e.message}`);
    }
  }
}

export async function askValidWinning(setWinning, parseWinning) {
  while (true) {
    try {
      Console.print(""); // 실행 예시와 동일한 빈 줄
      const raw = await setWinning();
      return parseWinning(raw);
    } catch (e) {
      Console.print(`[ERROR] ${e.message}`);
    }
  }
}

export async function askValidBonus(setBonus, parseBonus, winningNumbers) {
  while (true) {
    try {
      const { bonusNumber } = await setBonus(winningNumbers);
      return parseBonus(String(bonusNumber), winningNumbers);
    } catch (e) {
      Console.print(`[ERROR] ${e.message}`);
    }
  }
}