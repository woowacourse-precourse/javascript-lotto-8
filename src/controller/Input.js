import { MissionUtils } from '@woowacourse/mission-utils';
import { PROMPT } from '../constants/Constants.js';

class Input {
  static async readPurchaseAmount() {
    const input = await MissionUtils.Console.readLineAsync(
      PROMPT.PURCHASE_AMOUT
    );
    return input;
  }

  static async readDrawNumbers() {
    const input = await MissionUtils.Console.readLineAsync(PROMPT.DRAW_NUMBER);
    return input.split(',').map((x) => x.trim());
  }

  static async readBonusNumber() {
    const input = await MissionUtils.Console.readLineAsync(PROMPT.BONUS_NUMBER);
    return input;
  }
}

export default Input;
