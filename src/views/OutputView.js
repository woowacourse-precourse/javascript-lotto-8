import { MissionUtils } from '@woowacourse/mission-utils';
import { MESSAGE } from '../utils/constants';

class OutputView {
  static print(message) {
    MissionUtils.Console.print(message);
  }

  static printPurchaseCount(count) {
    this.print(MESSAGE.PURCHASE_RESULT(count));
  }
}

export default OutputView;
