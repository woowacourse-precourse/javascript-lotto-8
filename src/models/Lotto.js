import { LottoNumbersValidator } from "../utils/index.js";

export class Lotto {
  #numbers;

  constructor(numbers) {
    const validator = new LottoNumbersValidator();
    validator.validateLottoNumbers(numbers);
    this.#numbers = numbers;
  }

  getNumbers() {
    return [...this.#numbers];
  }
}
