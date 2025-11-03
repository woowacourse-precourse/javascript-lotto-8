import { MissionUtils } from '@woowacourse/mission-utils';

export default class InputView {
  static async readPurchaseAmount() {
    return MissionUtils.Console.readLineAsync('구입 금액을 입력해 주세요.\n');
  }

  static async readWinningLotto() {
    return MissionUtils.Console.readLineAsync('당첨 번호를 입력해 주세요.\n');
  }

  static async readBonusNumber() {
    return MissionUtils.Console.readLineAsync('보너스 번호를 입력해 주세요.\n');
  }
}
