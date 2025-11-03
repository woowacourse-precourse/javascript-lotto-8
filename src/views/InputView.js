import { MissionUtils } from '@woowacourse/mission-utils';
import { MESSAGE } from '../utils/constants.js';

class InputView {
  static async readUserInput(query) {
    return await MissionUtils.Console.readLineAsync(query);
  }

  static async readPurchaseAmount() {
    const amountInput = await this.readUserInput(MESSAGE.PURCHASE_AMOUNT_INPUT);

    return amountInput;
  }

  static async readWinningNumbers() {
    const winningNumbersInput = await this.readUserInput(
      MESSAGE.WINNING_NUMBERS_INPUT
    );

    return winningNumbersInput;
  }

  static async readBonusNumber() {
    const bonusNumberInput = await this.readUserInput(
      MESSAGE.BONUS_NUMBER_INPUT
    );

    return bonusNumberInput;
  }
}

export default InputView;
