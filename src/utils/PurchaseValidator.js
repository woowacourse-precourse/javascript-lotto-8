import { ERROR } from '../constants/Constants.js';

class PurchaseValidator {
  validate(input) {
    this.#validateEmpty(input);
    this.#validateNumber(input);
    this.#validatePositive(input);
    this.#validateUnit(input);
  }

  #validateEmpty(input) {
    if (!input || input.trim() === '') throw new Error(ERROR.EMPTY_INPUT);
  }

  #validateNumber(input) {
    if (isNaN(Number(input))) throw new Error(ERROR.NOT_A_NUMBER);
  }

  #validatePositive(input) {
    if (Number(input) <= 0) throw new Error(ERROR.NEGATIVE_NUMBER);
  }

  #validateUnit(input) {
    if (Number(input) % 1000 !== 0) throw new Error(ERROR.INVALID_UNIT);
  }
}

export default PurchaseValidator;
