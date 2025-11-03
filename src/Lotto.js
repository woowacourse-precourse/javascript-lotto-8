import { LOTTO, ERR } from "./constants/Const.js";

class Lotto {
  #numbers;

  constructor(numbers) {
    this.#validate(numbers);
    this.#numbers = [...numbers].sort((a, b) => a - b);
  }

  #validate(numbers) {
    if (!Array.isArray(numbers) || numbers.length !== LOTTO.SIZE) {
      throw new Error(ERR.SIZE);
    }
    const seen = new Set();
    for (const n of numbers) {
      if (!Number.isInteger(n) || n < LOTTO.MIN || n > LOTTO.MAX) {
        throw new Error(ERR.RANGE);
      }
      if (seen.has(n)) {
        throw new Error(ERR.DUP);
      }
      seen.add(n);
    }
  }

  getNumbers() {
    return [...this.#numbers];
  }
}

export default Lotto;
