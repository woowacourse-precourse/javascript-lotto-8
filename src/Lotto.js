import { ErrorMessage } from "./error/ErrorMessage.js";

class Lotto {
  #numbers;

  constructor(numbers) {
    this.#validate(numbers);
    this.#numbers = numbers;
  }

  #validate(numbers) {
    if (numbers.length !== 6) {
      throw new Error(ErrorMessage.lottoLengthInvaildateError);
    }

    if (numbers.length !== new Set(numbers).size) {
      throw new Error(ErrorMessage.lottoNumberDuplicateError);
    }
  }

  getLottoNumbers() {
    return this.#numbers;
  }

  // TODO: 추가 기능 구현
}

export default Lotto;
