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

  static readWinningNumbersInput() {
    return MissionUtils.Console.readLineAsync(INPUT_MESSAGE.WINNING_NUMBERS);
  }

  static readBonusNumberInput() {
    return MissionUtils.Console.readLineAsync(INPUT_MESSAGE.BONUS_NUMBER);
  }
}
