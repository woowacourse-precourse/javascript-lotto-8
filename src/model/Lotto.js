import { ERROR, LOTTO } from './constants.js';

class Lotto {
  #numbers;

  constructor(numbers) {
    this.#validate(numbers);
    this.#numbers = Object.freeze([...numbers]);
  }

  getNumbers() {
    return [...this.#numbers];
  }

  #validate(numbers) {
    if (!Array.isArray(numbers) || numbers.length !== LOTTO.COUNT)
      throw new Error(ERROR.NUM_COUNT);
    if (new Set(numbers).size !== LOTTO.COUNT) throw new Error(ERROR.DUPLICATE);
    if (!numbers.every(
            n => Number.isInteger(n) && n >= LOTTO.MIN && n <= LOTTO.MAX))
      throw new Error(ERROR.RANGE);
  }
}

export default Lotto;
