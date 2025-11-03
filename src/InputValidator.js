import { LOTTO_PRICE, ERROR_MESSAGES } from "./constants.js";

class InputValidator {
  #cnt;

  constructor(s) {
    const price = Number(s);
    this.#validate(price);
    this.#cnt = price / LOTTO_PRICE;
  }

  #validate(n) {
    if (isNaN(n) || !Number.isInteger(n))
      throw new Error(ERROR_MESSAGES.INVALID_AMOUNT_TYPE);
    if (n < LOTTO_PRICE) throw new Error(ERROR_MESSAGES.INVALID_AMOUNT_MIN);
    if (n % LOTTO_PRICE !== 0)
      throw new Error(ERROR_MESSAGES.INVALID_AMOUNT_UNIT);
  }

  getCount() {
    return this.#cnt;
  }
}

export default InputValidator;
