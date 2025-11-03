import { ERROR } from '../constants/Constants.js';

class PurchaseValidator {
  static validate(input) {
    this.#validateEmpty(input);
    this.#validateNumber(input);
    this.#validatePositive(input);
    this.#validateUnit(input);
  }

  static #validateEmpty(input) {
    if (!input || input.trim() === '') throw new Error(ERROR.EMPTY_INPUT);
  }

  static #validateNumber(input) {
    if (isNaN(Number(input))) throw new Error(ERROR.NOT_A_NUMBER);
  }

  static #validatePositive(input) {
    if (Number(input) <= 0) throw new Error(ERROR.NEGATIVE_NUMBER);
  }

  static #validateUnit(input) {
    if (Number(input) % 1000 !== 0) throw new Error(ERROR.INVALID_UNIT);
  }
}

export default PurchaseValidator;
