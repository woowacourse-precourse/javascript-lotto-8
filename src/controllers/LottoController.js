import PurchaseAmountValidator from '../models/PurchaseAmountValidator.js';
import InputParser from '../utils/InputParser.js';
import InputView from '../views/InputView.js';
import OutputView from '../views/OutputView.js';

class LottoController {
  static async validateAndGetPurchaseAmount() {
    const input = await InputView.readPurchaseAmount();
    const amount = InputParser.parseNumber(input);
    PurchaseAmountValidator.assertValid(amount);
    return amount;
  }
}

export default LottoController;
