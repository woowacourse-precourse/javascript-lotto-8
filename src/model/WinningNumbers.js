class WinningNumbers {
  #numbers;

  /**
   *
   * @param {string} numbers
   */
  constructor(numbers) {
    const splitNumber = numbers.split(',').map(Number);
    this.#numbers = [...splitNumber];
  }

  // WinningNumbers 객체 생성을 위한 팩토리 메서드
  static of(numbers) {
    return new WinningNumbers(numbers);
  }

  matchCount(lotto) {
    return lotto.calculateMatchCount(this.#numbers);
  }

  has(number) {
    return this.#numbers.includes(number);
  }
}

export default WinningNumbers;
