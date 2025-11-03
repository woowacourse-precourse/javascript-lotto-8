import { Console } from '@woowacourse/mission-utils';

import { INPUT_QUERY } from '../Constant.js';
import {
  validatePurchaseAmount,
  validateWinningNumbers,
  validateBonusNumber
} from '../Validation.js';

const InputView = {
  async readPurchaseAmount() {
    const amountInput = await Console.readLineAsync(INPUT_QUERY.PURCHASE_AMOUNT);

    validatePurchaseAmount(amountInput);

    return Number(amountInput);
  },

  async readWinningNumbers() {
    const numbersInput = await Console.readLineAsync(INPUT_QUERY.WINNING_NUMBERS);

    const numbers = numbersInput.split(',').map(Number);

    validateWinningNumbers(numbers);

    return numbers;
  },

  async readBonusNumber(winningNumbers) {
    const bonusInput = await Console.readLineAsync(INPUT_QUERY.BONUS_NUMBER);

    validateBonusNumber(bonusInput, winningNumbers);

    return Number(bonusInput);
  }
};

export default InputView;