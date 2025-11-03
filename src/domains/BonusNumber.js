import { validateBonusNumber } from '../utils/validators.js';

class BonusNumber {
  #number;

  constructor(number, winningNumbers) {
    validateBonusNumber(number, winningNumbers);
    this.#number = number;
  }

  getNumber() {
    return this.#number;
  }
}

export default BonusNumber;
