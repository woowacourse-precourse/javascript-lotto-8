import { MissionUtils } from '@woowacourse/mission-utils';
import { MESSAGE, RULE } from '../utils/constants.js';

class OutputView {
  static print(message) {
    MissionUtils.Console.print(message);
  }

  static printPurchaseCount(purchaseAmount) {
    const purchaseCount = Math.floor(purchaseAmount / RULE.LOTTO_PRICE);
    this.print(MESSAGE.PURCHASE_RESULT(purchaseCount));
  }

  static printLottos(lottos) {
    lottos.forEach((lotto) => {
      const numbers = lotto.getNumbers();
      this.print(MESSAGE.LOTTO(numbers));
    });
  }

  static printResult(resultStats) {
    this.print(MESSAGE.NEW_LINE);
    this.print(MESSAGE.STATISTICS_TITLE);
    this.print(MESSAGE.SEPARATOR);

    RULE.RESULT_ORDER.forEach((key) => {
      const label = MESSAGE.LABEL[key];
      const prize = RULE.PRIZE_TABLE[key];
      const count = resultStats[key];

      this.print(MESSAGE.RESULT_LINE(label, prize, count));
    });
  }

  static printProfitRate(rate) {
    const formattedRate = rate.toFixed(1);

    this.print(MESSAGE.PROFIT_RATE(formattedRate));
  }
}

export default OutputView;
