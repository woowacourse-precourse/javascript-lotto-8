import LottoConstants from './constants/LottoConstants';

class Lotto {
  #numbers;

  /**
   * 로또를 생성합니다.
   * @param {number[]} numbers - 로또 번호 배열 (6개)
   * @throws {Error} 번호가 6개가 아니거나, 범위를 벗어나거나, 중복된 경우
   */
  constructor(numbers) {
    this.#validate(numbers);
    this.#numbers = this.#sortNumbers(numbers);
  }

  /**
   * 로또 번호의 유효성을 검증합니다.
   * 개수, 범위, 중복을 확인합니다.
   * @param {number[]} numbers - 검증할 번호 배열
   * @throws {Error} 유효하지 않은 번호인 경우
   */
  #validate(numbers) {
    this.#validateCount(numbers);
    this.#validateRange(numbers);
    this.#validateNoDuplicates(numbers);
  }

  /**
   * 번호 개수를 검증합니다.
   * @private
   * @param {number[]} numbers - 검증할 번호 배열
   * @throws {Error} 번호가 6개가 아닌 경우
   */
  #validateCount(numbers) {
    if (numbers.length !== LottoConstants.NUMBERS_COUNT) {
      throw new Error('[ERROR] 로또 번호는 6개여야 합니다.');
    }
  }

  /**
   * 번호 범위를 검증합니다.
   * 1부터 45 사이의 정수만 허용합니다.
   * @private
   * @param {number[]} numbers - 검증할 번호 배열
   * @throws {Error} 범위를 벗어난 숫자가 있는 경우
   */
  #validateRange(numbers) {
    const validRange = numbers.every(
      (num) =>
        Number.isInteger(num) &&
        num >= LottoConstants.MIN_NUMBER &&
        num <= LottoConstants.MAX_NUMBER
    );
    if (!validRange) {
      throw new Error('[ERROR] 로또 번호는 1부터 45 사이의 숫자여야 합니다.');
    }
  }

  /**
   * 번호 중복을 검증합니다.
   * @private
   * @param {number[]} numbers - 검증할 번호 배열
   * @throws {Error} 중복된 숫자가 있는 경우
   */
  #validateNoDuplicates(numbers) {
    const uniqueNumbers = new Set(numbers);
    if (uniqueNumbers.size !== numbers.length) {
      throw new Error('[ERROR] 로또 번호에 중복된 숫자가 있습니다.');
    }
  }

  /**
   * 삽입 정렬을 사용하여 번호를 오름차순으로 정렬합니다.
   * 원본 배열을 변경하지 않고 새로운 배열을 반환합니다.
   * @private
   * @param {number[]} numbers - 정렬한 번호 배열
   * @returns {number[]} 오름차순으로 정렬된 새로운 배열
   */
  #sortNumbers(numbers) {
    const sorted = [...numbers];
    for (let i = 1; i < sorted.length; i++) {
      const current = sorted[i];
      let j = i - 1;

      while (j >= 0 && sorted[j] > current) {
        sorted[j + 1] = sorted[j];
        j--;
      }
      sorted[j + 1] = current;
    }
    return sorted;
  }

  /**
   * 로또 번호를 반환합니다.
   * 외부에서 직접 수정할 수 없도록 복사본을 반환합니다.
   * @returns {number[]} 로또 번호 배열 (오름차순)
   */
  get numbers() {
    return [...this.#numbers];
  }
}

export default Lotto;
