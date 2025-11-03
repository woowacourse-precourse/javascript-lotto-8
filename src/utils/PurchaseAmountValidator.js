import { ERRORS, LOTTO } from "../constants/index.js";

export class PurchaseAmountValidator {
  validatePurchaseAmount(amount) {
    const parsedAmount = parseInt(amount);
    this.validateFormat(amount, parsedAmount);
    this.validateUnit(parsedAmount);
  }

  validateFormat(amount, parsedAmount) {
    if (amount == "" || amount.trim() === "") {
      throw new Error(ERRORS.PURCHASE_AMOUNT_FORMAT);
    }

    if (
      isNaN(parsedAmount) ||
      amount !== parsedAmount.toString() ||
      parsedAmount <= 0
    ) {
      throw new Error(ERRORS.PURCHASE_AMOUNT_FORMAT);
    }
  }

  validateUnit(amount) {
    if (amount % LOTTO.PRICE !== 0) {
      throw new Error(ERRORS.PURCHASE_AMOUNT_UNIT);
    }
  }
}
