import { Random } from '@woowacourse/mission-utils';
import {
  LOTTO_ERROR_MESSAGES,
  GAME_PARAMETER,
} from '../constants/Constants.js';

class Lotto {
  #numbers;

  constructor(numbers) {
    const finalNumbers = numbers ?? this.#randomPicker();
    this.#validate(finalNumbers);
    finalNumbers.sort((a, b) => a - b);
    this.#numbers = finalNumbers;
  }

  #validate(numbers) {
    if (numbers.length !== GAME_PARAMETER.LOTTO_NUMBERS_COUNT) {
      throw new Error(LOTTO_ERROR_MESSAGES.LOTTO_NUMBERS_COUNT_ERROR);
    }

    const uniqueNumbers = new Set(numbers);
    if (uniqueNumbers.size !== GAME_PARAMETER.LOTTO_NUMBERS_COUNT) {
      throw new Error(LOTTO_ERROR_MESSAGES.LOTTO_NUMBERS_DUPLICATION_ERROR);
    }
  }

  getNumbers() {
    return this.#numbers;
  }

  #randomPicker() {
    const numbers = Random.pickUniqueNumbersInRange(
      GAME_PARAMETER.MIN_LOTTO_RANGE,
      GAME_PARAMETER.MAX_LOTTO_RANGE,
      GAME_PARAMETER.LOTTO_NUMBERS_COUNT
    );
    return numbers;
  }
}

export default Lotto;
