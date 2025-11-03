export class User {
  #tickets;
  #purchaseAmount;

  constructor(tickets = [], purchaseAmount = 0) {
    this.#tickets = tickets;
    this.#purchaseAmount = purchaseAmount;
  }

  getTickets() {
    return this.#tickets;
  }

  getPurchaseAmount() {
    return this.#purchaseAmount;
  }
}
