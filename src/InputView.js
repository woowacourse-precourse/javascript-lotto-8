import { Console } from '@woowacourse/mission-utils';
import { PROMPT_MESSAGES } from './Constants.js';

const InputView = {
  async readPurchaseAmount() {
    return Console.readLineAsync(PROMPT_MESSAGES.GET_PURCHASE_AMOUNT);
  },

  async readWinningNumbers() {
    return Console.readLineAsync(PROMPT_MESSAGES.GET_WINNING_NUMBERS);
  },

  async readBonusNumber() {
    return Console.readLineAsync(PROMPT_MESSAGES.GET_BONUS_NUMBER);
  },
};

export default InputView;