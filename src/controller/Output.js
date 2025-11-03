import { MissionUtils } from '@woowacourse/mission-utils';
import { PRINT } from '../constants/Constants.js';
import { RANK } from '../constants/LottoConstants.js';

class Output {
  static printCount(count) {
    MissionUtils.Console.print(PRINT.PURCHASE_AMOUT(count));
  }

  static printLottos(lottos) {
    lottos.forEach((lotto) => {
      const numbers = lotto.getNumbers();
      MissionUtils.Console.print(`[${numbers.join(', ')}]`);
    });
  }

  static printStatistics(rank) {
    MissionUtils.Console.print(PRINT.STATISTICS_TITLE);

    for (let i = 5; i >= 1; i--) {
      MissionUtils.Console.print(`${RANK[i]} - ${rank[i]}개`);
    }
  }

  static printProfitRate(rate) {
    MissionUtils.Console.print(PRINT.PROFIT_RATE(rate));
  }

  static printError(message) {
    MissionUtils.Console.print(message);
  }
}

export default Output;
