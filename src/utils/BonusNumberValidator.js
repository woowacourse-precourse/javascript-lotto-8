import { ERROR } from '../constants/Constants.js';

class BonusNumberValidator {
  validate(input, drawNumbers = []) {
    this.#validateEmpty(input);
    this.#validateNumber(input);
    this.#validateRange(input);
    this.#validateUnique(input, drawNumbers);
  }

  #validateEmpty(input) {
    if (!input || input.trim() === '') throw new Error(ERROR.EMPTY_INPUT);
  }

  #validateNumber(input) {
    if (isNaN(Number(input))) throw new Error(ERROR.NOT_A_NUMBER);
    if (!Number.isInteger(Number(input))) throw new Error(ERROR.NOT_A_NUMBER);
  }

  #validateRange(input) {
    if (input < 1 || input > 45) throw new Error(ERROR.INVALID_RANGE);
  }

  #validateUnique(input, drawNumbers) {
    const numbers = new Set(drawNumbers.map(Number));
    if (numbers.has(Number(input))) throw new Error(ERROR.NOT_UNIQUE);
  }
}

export default BonusNumberValidator;
