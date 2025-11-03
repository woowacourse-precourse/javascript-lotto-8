import { ERROR_MESSAGE, RULE } from '../utils/constants.js';

class PurchaseAmountValidator {
  static assertValid(amount) {
    if (
      Number.isNaN(amount) ||
      !Number.isInteger(amount) ||
      amount < RULE.LOTTO_PRICE
    ) {
      throw new Error(ERROR_MESSAGE.INVALID_AMOUNT_FORMAT);
    }

    if (amount % RULE.LOTTO_PRICE !== 0) {
      throw new Error(ERROR_MESSAGE.INVALID_AMOUNT);
    }
  }
}

export default PurchaseAmountValidator;
