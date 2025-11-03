import { ERROR_MESSAGE } from '../constants/errorMessage.js';

class Lotto {
  #numbers;

  constructor(numbers) {
    this.#validate(numbers);
    this.#numbers = numbers;
    this.#sortNumber();
  }

  #validate(numbers) {
    // 로또 번호 개수 검사
    if (numbers.length !== 6) {
      throw new Error(ERROR_MESSAGE.LOTTO_NUMBER_COUNT);
    }

    // 로또 번호 숫자 검사
    if (numbers.some((number) => typeof number !== 'number' || isNaN(number))) {
      throw new Error(ERROR_MESSAGE.LOTTO_NUMBER_NOT_NUMBER);
    }

    // 로또 번호 중복 검사
    if (new Set(numbers).size !== numbers.length) {
      throw new Error(ERROR_MESSAGE.LOTTO_NUMBER_DUPLICATE);
    }

    // 로또 번호 범위 검사
    if (numbers.some((number) => number < 1 || number > 45)) {
      throw new Error(ERROR_MESSAGE.LOTTO_NUMBER_RANGE);
    }
  }

  // TODO: 추가 기능 구현
  // numbers 오름차순 정렬
  #sortNumber() {
    this.#numbers.sort((a, b) => a - b);
  }

  get numbers() {
    return this.#numbers;
  }
}

export default Lotto;
