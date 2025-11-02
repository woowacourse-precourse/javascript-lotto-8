import { ERROR } from '../constants/error.js';

class Lotto {
  #numbers;

  constructor(numbers) {
    this.#validate(numbers);
    this.#numbers = numbers.sort((a, b) => a - b);
  }

  #validate(numbers) {
    if (!Array.isArray(numbers)) {
      throw new Error(ERROR.INVALID_TYPE);
    }

    if (numbers.length !== 6) {
      throw new Error(ERROR.INVALID_NUMBER_COUNT);
    }

    const unique = new Set(numbers);
    if (unique.size !== 6) {
      throw new Error(ERROR.DUPLICATED_NUMBER);
    }

    numbers.forEach((n) => {
      if (n < 1 || n > 45) {
        throw new Error(ERROR.INVALID_NUMBER_RANGE);
      }
    });
  }

  getNumbers() {
    return this.#numbers;
  }
}

export default Lotto;
