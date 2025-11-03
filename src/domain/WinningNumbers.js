import { validateWinningNumbers } from '../utils/validator.js';

class WinningNumbers {
  #numbers;

  constructor(input) {
    this.#numbers = validateWinningNumbers(input);
  }

  getNumbers() {
    return this.#numbers;
  }
}

export default WinningNumbers;
