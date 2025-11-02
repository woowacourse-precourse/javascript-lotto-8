import Validation from './utils/Validation.js';

class Lotto {
  #numbers;

  constructor(numbers) {
    this.#validate(numbers);
    this.#numbers = numbers;
  }

  #validate(numbers) {
    Validation.validateLottoNumbers(numbers);
  }

  getNumbers() {
    return this.#numbers;
  }

  // 오름차순(작은 수 -> 큰 수) 정렬
  getSortedNumbersString() {
    return `[${[...this.#numbers].sort((a, b) => a - b).join(', ')}]`;
  }
}

export default Lotto;