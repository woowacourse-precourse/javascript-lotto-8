import { MissionUtils } from '@woowacourse/mission-utils';
import { PROMPT } from '../constants/Constants.js';

class Input {
  async readPurchaseAmount() {
    const input = await MissionUtils.Console.readLineAsync(
      PROMPT.PURCHASE_AMOUT
    );
    return input;
  }

  async readDrawNumbers() {
    const input = await MissionUtils.Console.readLineAsync(PROMPT.DRAW_NUMBER);
    return input.split(',').map((x) => x.trim());
  }

  async readBonusNumber() {
    const input = await MissionUtils.Console.readLineAsync(PROMPT.BONUS_NUMBER);
    return input;
  }
}

export default Input;
