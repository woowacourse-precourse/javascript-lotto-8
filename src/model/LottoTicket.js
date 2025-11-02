import Lotto from './Lotto.js';

class LottoTicket {
  #tickets;

  constructor(numbersArr) {
    this.#tickets =
        Object.freeze(numbersArr.map(numbers => new Lotto(numbers)));
  }

  getTickets() {
    return [...this.#tickets];
  }
}

export default LottoTicket;
