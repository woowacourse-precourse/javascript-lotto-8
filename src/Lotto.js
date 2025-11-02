import { ERROR_MESSAGES, LOTTO_SETTINGS } from './Constants.js';

class Lotto {
  #numbers;

  constructor(numbers) {
    this.#validate(numbers);
    this.#numbers = numbers.sort((a, b) => a - b);
  }

  #validate(numbers) {
    if (numbers.length !== 6) {
      throw new Error(ERROR_MESSAGES.invalidLottoLength);
    }

    if (this.#hasDuplicates(numbers)) {
      throw new Error(ERROR_MESSAGES.duplicateLottoNumbers);
    }

    if (this.#isInvalidRange(numbers)) {
      throw new Error(ERROR_MESSAGES.invalidLottoRange);
    }
  }

  /**
   * 중복된 숫자가 있는 지 확인
   * @param {number[]} numbers
   * @returns {boolean} - 중복 여부
   */
  #hasDuplicates(numbers) {
    const uniqueNumbers = new Set(numbers);
    return uniqueNumbers.size !== numbers.length;
  }

  /**
   * 1~45 범위를 벗어난 숫자가 있는지 확인
   * @param {number[]} numbers
   * @returns {boolean} - 범위 이탈 여부
   */
  #isInvalidRange(numbers) {
    return numbers.some((n) => n < LOTTO_SETTINGS.minNumber || n > LOTTO_SETTINGS.maxNumber);
  }

  /**
   * 로또 번호 목록 반환
   * @returns {number[]} 정렬된 로또 번호
   */
  getNumbers() {
    return this.#numbers;
  }
}

export default Lotto;
