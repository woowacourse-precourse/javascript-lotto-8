import { LOTTO_COUNT, LOTTO_MAX, LOTTO_MIN } from "./constants/constants.js";
import { ERROR_MESSAGES } from "./constants/messages.js";

class Lotto {
  #numbers;

  constructor(numbers) {
    this.#validate(numbers);
    this.#numbers = numbers;
  }

  #validate(numbers) {
    if (numbers.length !== LOTTO_COUNT) {
      throw new Error(ERROR_MESSAGES.LOTTO_NUMBERS_COUNT_INVALID);
    }

    if (
      !numbers.every(
        (number) =>
          Number.isInteger(number) && number >= LOTTO_MIN && number <= LOTTO_MAX
      )
    ) {
      throw new Error(ERROR_MESSAGES.LOTTO_NUMBER_OUT_OF_RANGE);
    }

    const uniqueCount = new Set(numbers).size;
    if (uniqueCount !== LOTTO_COUNT) {
      throw new Error(ERROR_MESSAGES.LOTTO_NUMBERS_DUPLICATE);
    }
  }
}

export default Lotto;
