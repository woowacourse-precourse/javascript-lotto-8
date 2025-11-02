import { ERROR_MESSAGE } from '../constant/index.js';
import { isInRange, isPositiveInteger } from '../utils/validate.js';

class BonusNumber {
  #number;

  /**
   *
   * @param {string | number} number
   * @param {WinningNumber} WinningNumbers
   */
  constructor(number, WinningNumbers) {
    BonusNumber.#validate(Number(number), WinningNumbers);
    this.#number = Number(number);
  }

  // BonusNumber 객체 생성을 위한 팩토리 메서드
  static of(number, WinningNumbers) {
    return new BonusNumber(number, WinningNumbers);
  }

  static #validate(number, WinningNumbers) {
    if (!isPositiveInteger(number))
      throw new Error(ERROR_MESSAGE.INVALID_NUMBER_TYPE);
    if (!isInRange(number)) throw new Error(ERROR_MESSAGE.OUT_OF_RANGE);
    if (WinningNumbers.has(number))
      throw new Error(ERROR_MESSAGE.DUPLICATE_WITH_WINNING_NUMBER);
  }

  isIncludeLotto(lotto) {
    return lotto.hasNumber(this.#number);
  }
}

export default BonusNumber;
