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
  }

  #validateLength(numbers) {
    if (numbers.length !== LOTTO.NUMBER_COUNT) {
      throw new Error(ERROR.INVALID_LOTTO_COUNT);
    }
  }

  getNumbers() {
    return this.#numbers;
  }

  #validateUnique(numbers) {
    const unique = new Set(numbers);
    if (unique.size !== numbers.length) throw new Error(ERROR.NOT_UNIQUE);
  }
}

export default Lotto;
