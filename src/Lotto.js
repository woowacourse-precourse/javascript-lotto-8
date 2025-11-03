import { LOTTO_RULES, ERROR_MESSAGES } from "./Constants";

class Lotto {
  #numbers;

  constructor(numbers) {
    this.#validate(numbers);
    this.#numbers = numbers.sort((a, b) => a - b);
  }

  #validate(numbers) {
    if (numbers.length !== LOTTO_RULES.NUMBER_COUNT) {
      throw new Error(`[ERROR] ${ERROR_MESSAGES.INVALID_COUNT}`);
    }

    const uniqueNumbers = new Set(numbers);
    if (uniqueNumbers.size !== LOTTO_RULES.NUMBER_COUNT) {
      throw new Error(`[ERROR] ${ERROR_MESSAGES.DUPLICATE_NUMBERS}`);
    }

    if (numbers.some(n => n < LOTTO_RULES.MAX_NUMBER || n > LOTTO_RULES.MAX_NUMBER)) {
      throw new Error(`[ERROR] ${ERROR_MESSAGES.OUT_OF_RANGE}`);
    }
  }


}

export default Lotto;
