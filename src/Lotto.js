import { LOTTO_NUMBER_COUNT, ERROR_MESSAGES } from "./constants.js";

class Lotto {
  #numbers;

  constructor(numbers) {
    this.#validate(numbers);
    this.#numbers = numbers;
  }

  #validate(numbers) {
    if (numbers.length !== LOTTO_NUMBER_COUNT) {
      throw new Error(ERROR_MESSAGES.INVALID_LOTTO_COUNT);
    }
    if (new Set(numbers).size !== numbers.length) {
      throw new Error(ERROR_MESSAGES.DUPLICATE_LOTTO_NUMBER);
    }
  }

  print() {
    return `[${this.#numbers.join(", ")}]`;
  }

  get() {
    return this.#numbers;
  }
}

export default Lotto;
