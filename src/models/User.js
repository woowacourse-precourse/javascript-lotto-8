//사용자가 보유한 로또 티켓들만 소유하고 있는 도메인 객체.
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
