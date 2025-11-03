import { MissionUtils } from "@woowacourse/mission-utils";
import { IO_MESSAGES } from "../constants/index.js";

export class InputView {
  async readPurchaseAmount() {
    const input = await MissionUtils.Console.readLineAsync(
      IO_MESSAGES.PROMPT_PURCHASE_AMOUNT
    );
    return input;
  }

  async readWinningNumbers() {
    const input = await MissionUtils.Console.readLineAsync(
      IO_MESSAGES.PROMPT_WINNING_NUMBERS
    );
    return input;
  }

  async readBonusNumber() {
    const input = await MissionUtils.Console.readLineAsync(
      IO_MESSAGES.PROMPT_BONUS_NUMBER
    );
    return input;
  }
}
