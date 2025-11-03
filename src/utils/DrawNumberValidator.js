import { ERROR } from '../constants/Constants.js';
import { LOTTO } from '../constants/LottoConstants.js';

class DrawNumberValidator {
  static validate(numbers) {
    this.#validateLength(numbers);
    this.#validateUnique(numbers);
    this.#validateNumbers(numbers);
    this.#validateRange(numbers);
  }

  static #validateLength(numbers) {
    if (numbers.length !== LOTTO.NUMBER_COUNT)
      throw new Error(ERROR.INVALID_NUMBER_LENGTH);
  }

  static #validateNumbers(numbers) {
    numbers.forEach((num) => {
      if (!num || num.trim() === '') throw new Error(ERROR.NOT_A_NUMBER);
      if (isNaN(Number(num))) throw new Error(ERROR.NOT_A_NUMBER);
      if (!Number.isInteger(Number(num))) throw new Error(ERROR.NOT_A_NUMBER);
    });
  }

  static #validateUnique(numbers) {
    const unique = new Set(numbers.map(Number));
    if (unique.size !== numbers.length) throw new Error(ERROR.NOT_UNIQUE);
  }

  static #validateRange(numbers) {
    numbers.forEach((num) => {
      if (Number(num) < LOTTO.MIN_NUMBER || Number(num) > LOTTO.MAX_NUMBER)
        throw new Error(ERROR.INVALID_RANGE);
    });
  }
}

export default DrawNumberValidator;
