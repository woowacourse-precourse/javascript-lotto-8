import { validatePurchaseAmount } from '../utils/validator.js';
import { LOTTO } from '../constants/lotto.js';

class PurchaseAmount {
  #amount;

  constructor(input) {
    this.#amount = validatePurchaseAmount(input);
  }

  getLottoCount() {
    return this.#amount / LOTTO.PRICE;
  }

  getAmount() {
    return this.#amount;
  }
}

export default PurchaseAmount;
