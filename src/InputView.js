import { Console } from '@woowacourse/mission-utils';
import { PROMPTS } from './Constants.js';

class InputView {
  /**
   * 로또 구입 금액 입력을 받습니다.
   * @returns {Promise<string>} 사용자가 입력한 구입 금액 문자열
   */
  static async readPurchaseAmount() {
    const input = await Console.readLineAsync(PROMPTS.purchaseAmount);
    return input;
  }
}

export default InputView;
