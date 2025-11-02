import { Console } from '@woowacourse/mission-utils';

import InputView from './InputView.js';
import Validation from './Validation.js';

class App {
  async run() {
    try {
      const purchaseAmount = await this.#getValidPurchaseAmount();
    } catch (err) {
      Console.print(err.message);
    }
  }

  /**
   * 유효한 구입 금액을 입력받을 때까지 반복
   * @returns {Promise<number>} 유효성 검사를 통과한 구입 금액
   */
  async #getValidPurchaseAmount() {
    while (true) {
      try {
        const amountInput = await InputView.readPurchaseAmount();
        const validAmount = Validation.validatePurchaseAmount(amountInput);
        return validAmount;
      } catch (error) {
        Console.print(error.message);
      }
    }
  }
}

export default App;
