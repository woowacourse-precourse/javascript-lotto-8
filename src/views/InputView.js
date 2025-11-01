import { MissionUtils } from "@woowacourse/mission-utils";
import { INTRO_MESSAGE } from "../constants/index.js";

const InputView = {
  async readAmount() {
    const input = await MissionUtils.Console.readLineAsync(
      INTRO_MESSAGE.INPUT_AMOUNT
    );
    return input.trim();
  },

  async readWinningNumbers() {
    const input = await MissionUtils.Console.readLineAsync(
      INTRO_MESSAGE.INPUT_WINNING_NUMBERS
    );
    return input
      .trim()
      .split(",")
      .map((num) => Number(num));
  },

  async readBonusNumber() {
    const input = await MissionUtils.Console.readLineAsync(
      INTRO_MESSAGE.INPUT_BONUS_NUMBER
    );
    return Number(input.trim());
  },
};

export default InputView;
