import { LottoError } from "../validate/LottoError.js";
import { validateNumbersArray } from "../validate/Validator.js";

class Lotto {
  #numbers;

  constructor(numbers) {
    this.#validate(numbers);
    this.#numbers = numbers;
  }

  getNumbers() {
    return [...this.#numbers];
  }

  #validate(numbers) {
    try {
      validateNumbersArray(numbers, "로또 번호");
    } catch (e) {
      throw LottoError(e?.message || "값을 입력해 주세요.");
    }
  }
}

export default Lotto;
