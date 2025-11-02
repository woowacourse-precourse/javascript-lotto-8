import { Console } from '@woowacourse/mission-utils';
import PurchaseAmount from './domain/PurchaseAmount.js';
import MESSAGE from './constants/message.js';

class App {
  // App.js
  async run() {
    const input = await Console.readLineAsync(MESSAGE.INPUT_PURCHASE_AMOUNT);
    const purchaseAmount = new PurchaseAmount(input);
    Console.print(MESSAGE.PURCHASE_RESULT(purchaseAmount.getLottoCount()));
  }
}

export default App;
