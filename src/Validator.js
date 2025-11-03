import { COST_PER_LOTTO, MAX_LOTTO_NUM, MIN_LOTTO_NUM } from "./constants.js";

export class Validator {
  static validateNumber(numStr) {
    if (numStr.trim() === "" || isNaN(Number(numStr.trim()))) {
      throw new Error(`[ERROR] 유효한 숫자가 아닙니다.`);
    }
  }

  static validatePurchaseAmount(amount) {
    if (amount < COST_PER_LOTTO) {
      throw new Error(
        `[ERROR] 로또 최소 구입 금액은 ${COST_PER_LOTTO}원 입니다.`
      );
    }
    if (amount % COST_PER_LOTTO !== 0) {
      throw new Error(
        `[ERROR] 구입 금액은 ${COST_PER_LOTTO}원으로 나누어 떨어져야 합니다.`
      );
    }
  }

  static validateWinningAndBonusNumbers(winningNumbers, bonusNumber) {
    this.#isValidWinningNumbers(winningNumbers);
    if (winningNumbers.includes(bonusNumber)) {
      throw new Error(`[ERROR] 당첨숫자와 보너스 숫자는 중복될 수 없습니다.`);
    }
  }

  static #isValidWinningNumbers(winningNumbers) {
    for (let num of winningNumbers) {
      if (num < MIN_LOTTO_NUM || num > MAX_LOTTO_NUM) {
        throw new Error(`[ERROR] 유효한 당첨 숫자가 아닙니다.`);
      }
    }
    const winningNumbersSet = new Set([...winningNumbers]);
    if (winningNumbers.length !== winningNumbersSet.size) {
      throw new Error(`[ERROR] 당첨 숫자는 중복될 수 없습니다.`);
    }
  }
}
