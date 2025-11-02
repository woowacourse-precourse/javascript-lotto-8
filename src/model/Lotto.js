import { ERROR_MESSAGE } from '../constant/index.js';
import {
  isDuplicate,
  isEveryInRange,
  isValidLottoLength,
} from '../utils/validate.js';

export default class Lotto {
  #numbers;

  constructor(numbers) {
    Lotto.#validateLottoNumber(numbers);
    this.#numbers = new Set([...numbers].sort((a, b) => a - b));
  }

  // Lotto 객체 생성을 위한 팩토리 메서드
  static of(numbers) {
    return new Lotto(numbers);
  }

  getNumbers() {
    return [...this.#numbers].sort((a, b) => a - b);
  }

  hasNumber(number) {
    return this.#numbers.has(number);
  }

  calculateMatchCount(otherNumbers) {
    return otherNumbers.filter((value) => this.hasNumber(value)).length;
  }

  static #validateLottoNumber(numbers) {
    if (!isValidLottoLength(numbers))
      throw new Error(ERROR_MESSAGE.INVALID_LOTTO_LENGTH);
    if (!isEveryInRange(numbers)) throw new Error(ERROR_MESSAGE.OUT_OF_RANGE);
    if (isDuplicate(numbers)) throw new Error(ERROR_MESSAGE.DUPLICATE_NUMBER);
  }
}
