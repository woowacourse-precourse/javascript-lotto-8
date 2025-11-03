import { Console } from '@woowacourse/mission-utils';

import { INPUT_QUERY } from '../Constant.js';
import { validatePurchaseAmount } from '../Validation.js';

const InputView = {
  async readPurchaseAmount() {
    const amountInput = await Console.readLineAsync(INPUT_QUERY.PURCHASE_AMOUNT);

    validatePurchaseAmount(amountInput);

    return Number(amountInput);
  },

};

export default InputView;