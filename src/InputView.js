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

  /**
   * 당첨 번호 입력을 받습니다.
   * @returns {Promise<string>} 사용자가 입력한 당첨 번호 문자열 (예: '1,2,3,4,5,6')
   */
  static async readWinningNumbers() {
    const input = await Console.readLineAsync(PROMPTS.winningNumbers);
    return input;
  }

  /**
   * 보너스 번호 입력을 받습니다.
   * @returns {Promise<string>} 사용자가 입력한 보너스 번호 문자열 (예: '7')
   */
  static async readBonusNumber() {
    const input = await Console.readLineAsync(PROMPTS.bonusNumber);
    return input;
  }
}

export default InputView;
