import { MissionUtils } from '@woowacourse/mission-utils';
import { INPUT_MESSAGE } from '../constant/index.js';

class Input {
  static async readMoney() {
    return MissionUtils.Console.readLineAsync(INPUT_MESSAGE.MONEY);
  }

  static async readWinningNumbers() {
    return MissionUtils.Console.readLineAsync(INPUT_MESSAGE.WINNING_NUMBERS);
  }

  static async readBonusNumber() {
    return MissionUtils.Console.readLineAsync(INPUT_MESSAGE.BONUS_NUMBER);
  }
}

export default Input;
