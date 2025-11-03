import {
  LOTTO_NUMBER_COUNT,
  MIN_LOTTO_NUMBER,
  MAX_LOTTO_NUMBER,
  ERROR_MESSAGES,
} from "./constants.js";

class WinningNum {
  #numbers;
  #bonusNumber;

  constructor(numbers) {
    this.#validateNum(numbers);
    this.#numbers = numbers;
  }

  #validateNum(numbers) {
    if (numbers.some(isNaN)) {
      throw new Error(ERROR_MESSAGES.WINNING_NAN);
    }
    if (numbers.length !== LOTTO_NUMBER_COUNT) {
      throw new Error(ERROR_MESSAGES.WINNING_COUNT);
    }
    if (
      !numbers.every(
        (num) => num >= MIN_LOTTO_NUMBER && num <= MAX_LOTTO_NUMBER
      )
    ) {
      throw new Error(ERROR_MESSAGES.WINNING_RANGE);
    }
    if (new Set(numbers).size !== numbers.length) {
      throw new Error(ERROR_MESSAGES.WINNING_DUPLICATE);
    }
  }

  #validateBonusNumber(bonusNum) {
    if (isNaN(bonusNum)) {
      throw new Error(ERROR_MESSAGES.BONUS_NAN);
      Boolean;
    }
    if (bonusNum < MIN_LOTTO_NUMBER || bonusNum > MAX_LOTTO_NUMBER) {
      throw new Error(ERROR_MESSAGES.BONUS_RANGE);
    }
    if (this.#numbers.includes(bonusNum)) {
      throw new Error(ERROR_MESSAGES.BONUS_DUPLICATE);
    }
  }

  setBonusNum(n) {
    this.#validateBonusNumber(n);
    this.#bonusNumber = n;
  }

  getNumbers() {
    return this.#numbers;
  }
  getBonusNumber() {
    return this.#bonusNumber;
  }
}

export default WinningNum;
