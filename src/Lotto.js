import { ERROR_MESSAGE, RULE } from './utils/constants';

class Lotto {
  #numbers;

  constructor(numbers) {
    this.#validate(numbers);
    this.#numbers = numbers;
  }

  #validate(numbers) {
    if (!Array.isArray(numbers)) {
      throw new Error(ERROR_MESSAGE.INVALID_ARRAY);
    }

    if (numbers.length !== RULE.LOTTO_NUMBER_COUNT) {
      throw new Error(ERROR_MESSAGE.INVALID_LENGTH);
    }

    numbers.forEach((item) => {
      if (!Number.isInteger(item)) {
        throw new Error(ERROR_MESSAGE.INVALID_TYPE);
      }

      if (item < RULE.LOTTO_NUMBER_MIN || item > RULE.LOTTO_NUMBER_MAX) {
        throw new Error(ERROR_MESSAGE.OUT_OF_RANGE);
      }
    });

    if (new Set(numbers).size !== numbers.length) {
      throw new Error(ERROR_MESSAGE.DUPLICATED_NUMBER);
    }
  }

  // TODO: 추가 기능 구현
  // getNumbers() ?!
  // contains(n) 포함여부
  // countMatches(numbers)
}

export default Lotto;
