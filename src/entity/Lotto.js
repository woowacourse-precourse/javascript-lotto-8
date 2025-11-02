import { ERROR } from '../constants/Constants.js';
import { LOTTO } from '../constants/LottoConstants.js';

class Lotto {
  #numbers;

  constructor(numbers) {
    this.#validate(numbers);
    this.#numbers = numbers;
  }

  #validate(numbers) {
    if (numbers.length !== LOTTO.NUMBER_COUNT) {
      throw new Error(ERROR.INVALID_LOTTO_COUNT);
    }
  }

  getNumbers() {
    return this.#numbers;
  }
}

export default Lotto;
