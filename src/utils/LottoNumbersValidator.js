import { ERRORS, LOTTO } from "../constants/index.js";

export class LottoNumbersValidator {
  validateLottoNumbers(numbers) {
    this.validateLength(numbers);
    this.validateUnique(numbers);
    this.validateRange(numbers);
  }

  validateLength(numbers) {
    if (numbers.length !== LOTTO.NUMBERS_COUNT) {
      throw new Error(ERRORS.WINNING_NUMBER_COUNT);
    }
  }

  validateUnique(numbers) {
    if (numbers.length !== new Set(numbers).size) {
      throw new Error(ERRORS.WINNING_NUMBER_DUPLICATE);
    }
  }

  validateRange(numbers) {
    for (const number of numbers) {
      if (number < LOTTO.MIN_NUMBER || number > LOTTO.MAX_NUMBER) {
        throw new Error(ERRORS.WINNING_NUMBER_RANGE);
      }
    }
  }
}
