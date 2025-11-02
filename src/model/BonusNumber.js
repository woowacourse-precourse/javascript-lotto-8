class BonusNumber {
  #number;

  /**
   *
   * @param {string | number} number
   * @param {WinningNumber} WinningNumbers
   */
  constructor(number, WinningNumbers) {
    this.#number = Number(number);
  }

  // BonusNumber 객체 생성을 위한 팩토리 메서드
  static of(number, WinningNumbers) {
    return new BonusNumber(number, WinningNumbers);
  }

  isInclude(lotto) {
    return lotto.hasNumber(this.#number);
  }
}

export default BonusNumber;
