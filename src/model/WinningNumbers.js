import { ERROR_MESSAGE, SYMBOL } from '../constant/index.js';
import {
  isValidLottoLength,
  isEveryPositiveInteger,
  isEveryInRange,
  isDuplicate,
} from '../utils/validate.js';

class WinningNumbers {
  #numbers;

  /**
   *
   * @param {string} numbers
   */
  constructor(numbers) {
    const splitNumber = WinningNumbers.#parseNumbers(numbers);

    WinningNumbers.#validate(splitNumber);
    this.#numbers = [...splitNumber];
  }

  // WinningNumbers 객체 생성을 위한 팩토리 메서드
  static of(numbers) {
    return new WinningNumbers(numbers);
  }

  static #validate(numbers) {
    if (!isValidLottoLength(numbers))
      throw new Error(ERROR_MESSAGE.INVALID_LOTTO_LENGTH);
    if (!isEveryPositiveInteger(numbers))
      throw new Error(ERROR_MESSAGE.INVALID_NUMBER_TYPE);
    if (!isEveryInRange(numbers)) throw new Error(ERROR_MESSAGE.OUT_OF_RANGE);
    if (isDuplicate(numbers)) throw new Error(ERROR_MESSAGE.DUPLICATE_NUMBER);
  }

  matchCount(lotto) {
    return lotto.calculateMatchCount(this.#numbers);
  }

  has(number) {
    return this.#numbers.includes(number);
  }

  static #parseNumbers(numbers) {
    return numbers.split(SYMBOL.SEPARATOR).map(Number);
  }
}

export default WinningNumbers;
