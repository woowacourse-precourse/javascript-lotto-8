class WinningNumbers {
  #lotto;
  #bonusNumber;

  constructor(lotto, bonusNumber) {
    this.#lotto = lotto;
    this.#bonusNumber = bonusNumber;
  }

  getNumbers() {
    return this.#lotto.getNumbers();
  }

  getBonusNumber() {
    return this.#bonusNumber.getNumber();
  }
}

export default WinningNumbers;
