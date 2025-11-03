import { ERROR } from '../constants/Constants.js';
import { LOTTO } from '../constants/LottoConstants.js';

class Lotto {
  #numbers;

  constructor(numbers) {
    this.#validate(numbers);
    this.#numbers = numbers;
  }

  #validate(numbers) {
    this.#validateLength(numbers);
    this.#validateUnique(numbers);
    this.#validateRange(numbers);
    this.#validateNumbers(numbers);
  }

  #validateLength(numbers) {
    if (numbers.length !== LOTTO.NUMBER_COUNT) {
      throw new Error(ERROR.INVALID_LOTTO_COUNT);
    }
  }

  #validateNumbers(numbers) {
    numbers.forEach((num) => {
      if (isNaN(num) || !Number.isInteger(num))
        throw new Error(ERROR.NOT_A_NUMBER);
    });
  }

  getNumbers() {
    return this.#numbers;
  }

  #validateUnique(numbers) {
    const unique = new Set(numbers);
    if (unique.size !== numbers.length) throw new Error(ERROR.NOT_UNIQUE);
  }

  #validateRange(numbers) {
    numbers.forEach((num) => {
      if (Number(num) < LOTTO.MIN_NUMBER || Number(num) > LOTTO.MAX_NUMBER)
        throw new Error(ERROR.INVALID_RANGE);
    });
  }
}

export default Lotto;
