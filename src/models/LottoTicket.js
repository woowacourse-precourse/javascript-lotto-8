import { ERROR_MESSAGE } from "../constants";
import { getRandomNumber } from "../utils";
import Lotto from "./Lotto";

class LottoTicket {
  #ticket;

  constructor(amount) {
    this.#validate(amount);
    this.#ticket = this.#generateTickets(amount);
  }

  #validate(amount) {
    this.#validateNotEmpty(amount);
    this.#validateNumber(amount);
    this.#validateAmount(amount);
  }

  #validateNotEmpty(amount) {
    if (amount === "") {
      throw new Error(ERROR_MESSAGE.EMPTY_PURCHASE_AMOUNT);
    }
  }

  #validateNumber(amount) {
    if (String(Number(amount)) !== amount) {
      throw new Error(ERROR_MESSAGE.INVALID_PURCHASE_AMOUNT_TYPE);
    }
  }

  #validateAmount(amount) {
    const numAmount = Number(amount);
    if (numAmount % 1000 !== 0) {
      throw new Error(ERROR_MESSAGE.INVALID_PURCHASE_AMOUNT_UNIT);
    }
  }

  #generateTickets(amount) {
    const count = amount / 1000;
    return Array.from({ length: count }, () => this.#createLotto());
  }

  #createLotto() {
    const numbers = getRandomNumber();
    return new Lotto(numbers);
  }
}

export default LottoTicket;
