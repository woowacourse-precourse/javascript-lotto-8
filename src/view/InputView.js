import { MissionUtils } from '@woowacourse/mission-utils';

export default class InputView {
  static MESSAGES = {
    INPUT_PURCHASE_AMOUNT: '구입금액을 입력해 주세요.\n',
    INPUT_WINNING_NUMBERS: '당첨 번호를 입력해 주세요.\n',
    INPUT_BONUS_NUMBER: '보너스 번호를 입력해 주세요.\n',
  };

  /**
   * 구입 금액을 입력받습니다.
   * @returns {Promise<string>} 구입 금액 문자열
   */
  static async readPurchaseAmount() {
    return await MissionUtils.Console.readLineAsync(
      this.MESSAGES.INPUT_PURCHASE_AMOUNT
    );
  }

  /**
   * 당첨 번호를 입력받습니다.
   * 쉼표로 구분된 번호를 배열로 파싱하고, 각 번호의 공백을 제거합니다.
   * @returns {Promise<string[]>} 당첨 번호 문자열 배열
   */
  static async readWinningNumbers() {
    const DELIMITER = ',';
    const input = await MissionUtils.Console.readLineAsync(
      this.MESSAGES.INPUT_WINNING_NUMBERS
    );
    return input.split(DELIMITER).map((number) => number.trim());
  }

  /**
   * 보너스 번호를 입력받습니다.
   * @returns {Promise<string>} 보너스 번호 문자열
   */
  static async readBonusNumber() {
    return await MissionUtils.Console.readLineAsync(
      this.MESSAGES.INPUT_BONUS_NUMBER
    );
  }
}
