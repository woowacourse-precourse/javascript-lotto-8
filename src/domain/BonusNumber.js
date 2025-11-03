import { validateBonusNumber } from '../utils/validator.js';

class BonusNumber {
  #value;

  constructor(bonusNumber, winningNumbers) {
    validateBonusNumber(bonusNumber, winningNumbers);
    this.#value = bonusNumber;
  }

  get value() {
    return this.#value;
  }
}

export default BonusNumber;
