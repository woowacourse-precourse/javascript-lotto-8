import ERROR from "../../Constant/Error.js";

class Lotto {
  #numbers;

  constructor(numbers) {
    this.#validate(numbers);
    this.#numbers = numbers;
  }

  #validate(numbers) {
    if (numbers.length !== 6) throw new Error(ERROR.LOTTO_NUMBER_IS_SIX);
    if (new Set(numbers).size !== numbers.length) throw new Error(ERROR.NOT_DUPLICATED_NUMBER);
  }

  getLottos() {
    return this.#numbers;
  }
}

export default Lotto;
