import Lotto from './Lotto';

export default class Shop {
  #purchaseAmount;
  #tickets;

  /**
   *
   * @param {number} purchaseAmount
   * @param {Lotto[]} tickets
   */
  constructor(purchaseAmount, tickets) {
    this.#purchaseAmount = purchaseAmount;
    this.#tickets = tickets;
  }
}
