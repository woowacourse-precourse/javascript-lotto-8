import { LOTTO_ERRORS } from "./errorMessages.js";

class Lotto {
  #numbers;

  constructor(numbers) {
    this.#validate(numbers);
    this.#numbers = numbers;
  }

  #validate(numbers) {
    if (!numbers.every((num) => num >= 1 && num <= 45)) {
      throw new Error("[ERROR] " + LOTTO_ERRORS.RANGE);
    }
    const uniqueNumbers = new Set(numbers);
    if (uniqueNumbers.size !== numbers.length) {
      throw new Error("[ERROR] " + LOTTO_ERRORS.DUPLICATE);
    }
    if (numbers.length !== 6) {
      throw new Error("[ERROR] " + LOTTO_ERRORS.LENGTH);
    }
  }

  getNumbers() {
    return this.#numbers;
  }
}

export default Lotto;
