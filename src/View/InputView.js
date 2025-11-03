import { Console } from '@woowacourse/mission-utils';

import { INPUT_QUERY } from '../Constant.js';
import {
  validatePurchaseAmount,
  validateWinningNumbers
} from '../Validation.js';

const InputView = {
  async readPurchaseAmount() {
    const amountInput = await Console.readLineAsync(INPUT_QUERY.PURCHASE_AMOUNT);

    validatePurchaseAmount(amountInput);

    return Number(amountInput);
  },

  async readWinningNumbers() {
    const numbersInput = await Console.readLineAsync(
      INPUT_QUERY.WINNING_NUMBERS,
    );
    const numbers = numbersInput.split(',').map(Number);

    validateWinningNumbers(numbers);

    return numbers;
  },

};

export default InputView;