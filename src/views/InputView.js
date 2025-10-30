import { MissionUtils } from "@woowacourse/mission-utils";

const InputView = {
  async readAmount() {
    const input = await MissionUtils.Console.readLineAsync("");
    return input;
  },

  async readWinningNumbers() {
    const input = await MissionUtils.Console.readLineAsync("");
    return input;
  },

  async readBonusNumber() {
    const input = await MissionUtils.Console.readLineAsync("");
    return input;
  },
};

export default InputView;
