import { ERROR_MESSAGE } from '../constants/errorMessage.js';
import { LOTTO_PRICE } from '../constants/lotto.js';
import Lotto from './Lotto.js';

export default class Shop {
  #purchaseAmount;
  #tickets;

  /**
   *
   * @param {number} purchaseAmount
   * @param {Lotto[]} tickets
   */
  constructor(purchaseAmount, tickets) {
    this.#validatePurchaseAmount(purchaseAmount);
    this.#purchaseAmount = purchaseAmount;
    this.#tickets = tickets;
  }

  get purchaseAmount() {
    return this.#purchaseAmount;
  }

  get tickets() {
    return this.#tickets;
  }

  get ticketsCount() {
    return this.#tickets.length;
  }

  // 구입 금액 유효성 검사
  #validatePurchaseAmount(purchaseAmount) {
    if (typeof purchaseAmount !== 'number' || isNaN(purchaseAmount)) {
      throw new Error(ERROR_MESSAGE.PURCHASE_AMOUNT_NOT_NUMBER);
    }

    if (purchaseAmount <= 0) {
      throw new Error(ERROR_MESSAGE.PURCHASE_AMOUNT_POSITIVE);
    }

    if (purchaseAmount % LOTTO_PRICE !== 0) {
      throw new Error(ERROR_MESSAGE.PURCHASE_AMOUNT_NOT_UNIT);
    }
  }
}
