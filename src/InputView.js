import { MissionUtils } from "@woowacourse/mission-utils";
import { INPUT_MESSAGE } from "./messages.js";
import Validator from "./Validator.js";

export default class InputView {
  static async readPurchaseInput() {
    const purchaseInput = await MissionUtils.Console.readLineAsync(
      INPUT_MESSAGE.PURCHASE_INPUT
    );
    Validator.validPurchaseInput(purchaseInput);
    return purchaseInput;
  }

  static async readWinningNumbersInput() {
    const winningNumbersInput = await MissionUtils.Console.readLineAsync(
      INPUT_MESSAGE.WINNING_NUMBERS
    );
    const winningNumbers =
      Validator.validWinningNumbersInput(winningNumbersInput);
    return winningNumbers;
  }

  static async readBonusNumberInput(winningNumbers) {
    const bonusNumberInput = await MissionUtils.Console.readLineAsync(
      INPUT_MESSAGE.BONUS_NUMBER
    );
    const bonus = Validator.validBonusNumberInput(
      bonusNumberInput,
      winningNumbers
    );
    return bonus;
  }
}
