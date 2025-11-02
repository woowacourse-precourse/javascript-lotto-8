import { MissionUtils } from '@woowacourse/mission-utils';
import { MESSAGE } from '../utils/constants.js';

class OutputView {
  static print(message) {
    MissionUtils.Console.print(message);
  }

  static printPurchaseCount(count) {
    this.print(MESSAGE.PURCHASE_RESULT(count));
  }

  static printLottos(lottos) {
    lottos.forEach((lotto) => {
      this.print(MESSAGE.LOTTO(lotto));
    });
  }
}

export default OutputView;
