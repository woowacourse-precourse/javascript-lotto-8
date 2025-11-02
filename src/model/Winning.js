import { lottoError } from "../validate/LottoError.js";
import {
  validateNumbersArray,
  validateBonus,
} from "../validate/Validator.js";

class Winning {
  #numbers;
  #bonus;

  constructor(numbers, bonus) {
    this.#validate(numbers, bonus);
    this.#numbers = [...numbers].sort((a, b) => a - b);
    this.#bonus = Number(bonus);
  }

  getNumbers() {
    return [...this.#numbers];
  }
  getBonus() {
    return this.#bonus;
  }

  #validate(numbers, bonus) {
    try {
      validateNumbersArray(numbers, "당첨 번호");
      validateBonus(Number(bonus), numbers);
    } catch (e) {
      throw lottoError(e?.message || "값을 입력해 주세요.");
    }
  }
}

export default Winning;
