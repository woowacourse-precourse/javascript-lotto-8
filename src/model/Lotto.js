import { LottoError } from "../validate/LottoError.js";
import { validateNumbersArray } from "../validate/Validator.js";

class Lotto {
  #numbers;

  constructor(numbers) {
    this.#validate(numbers);
    this.#numbers = [...numbers].sort((a, b) => a - b);
  }

  getNumbers() {
    return [...this.#numbers];
  }

  #validate(numbers) {
    validateNumbersArray(numbers, "로또 번호");
  }
}

export default Lotto;
