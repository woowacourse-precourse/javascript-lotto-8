import LottoValidator from './models/LottoValidator.js';

class Lotto {
  #numbers;

  constructor(numbers) {
    this.#validate(numbers);
    this.#numbers = [...numbers].sort((a, b) => a - b);
  }

  #validate(numbers) {
    LottoValidator.assertArray(numbers);
    LottoValidator.assertLength(numbers);
    LottoValidator.assertNumbers(numbers);
  }

  getNumbers() {
    return [...this.#numbers];
  }

  contains(n) {
    return this.#numbers.includes(n);
  }

  countMatches(numbers) {
    let result = 0;

    numbers.forEach((number) => {
      if (this.contains(number)) {
        result += 1;
      }
    });

    return result;
  }
}

export default Lotto;
