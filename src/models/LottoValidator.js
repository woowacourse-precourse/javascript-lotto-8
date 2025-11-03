import { ERROR_MESSAGE, RULE } from '../utils/constants.js';

class LottoValidator {
  static assertArray(numbers) {
    if (!Array.isArray(numbers)) {
      throw new Error(ERROR_MESSAGE.INVALID_ARRAY);
    }
  }

  static assertLength(numbers) {
    if (numbers.length !== RULE.LOTTO_NUMBER_COUNT) {
      throw new Error(ERROR_MESSAGE.INVALID_LENGTH);
    }
  }

  static assertNumbers(numbers) {
    numbers.forEach((number) => {
      this.assertInteger(number);
      this.assertRange(number);
    });

    this.assertNoDuplicate(numbers);
  }

  static assertInteger(number) {
    if (!Number.isInteger(number)) {
      throw new Error(ERROR_MESSAGE.INVALID_TYPE);
    }
  }

  static assertRange(number) {
    if (number < RULE.LOTTO_NUMBER_MIN || number > RULE.LOTTO_NUMBER_MAX) {
      throw new Error(ERROR_MESSAGE.OUT_OF_RANGE);
    }
  }

  static assertNoDuplicate(numbers) {
    if (new Set(numbers).size !== numbers.length) {
      throw new Error(ERROR_MESSAGE.DUPLICATED_NUMBER);
    }
  }
}

export default LottoValidator;
