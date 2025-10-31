import LottoValidator from './models/LottoValidator';
import Validator from './models/LottoValidator';

class Lotto {
  #numbers;

  constructor(numbers) {
    this.#validate(numbers);
    this.#numbers = numbers;
  }

  #validate(numbers) {
    LottoValidator.assertArray(numbers);
    LottoValidator.assertLength(numbers);
    LottoValidator.assertNumbers(numbers);
  }

  // TODO: 추가 기능 구현
  // getNumbers() ?!
  // contains(n) 포함여부
  // countMatches(numbers)
}

export default Lotto;
