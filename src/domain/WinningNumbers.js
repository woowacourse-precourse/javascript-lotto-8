import Lotto from '../Lotto.js';

class WinningNumbers {
  #lotto;
  #bonusNumber;

  constructor(numbers, bonusNumber) {
    this.#lotto = new Lotto(numbers);
    this.#bonusNumber = bonusNumber;
  }

  getNumbers() {
    return this.#lotto.getNumbers();
  }

  getBonusNumber() {
    return this.#bonusNumber;
  }
}

export default WinningNumbers;
