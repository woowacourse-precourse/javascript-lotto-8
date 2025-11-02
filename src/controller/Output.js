import { MissionUtils } from '@woowacourse/mission-utils';
import { PRINT } from '../constants/Constants.js';
import { RANK } from '../constants/LottoConstants.js';

class Output {
  printCount(count) {
    MissionUtils.Console.print(PRINT.PURCHASE_AMOUT(count));
  }

  printLottos(lottos) {
    lottos.forEach((lotto) => {
      const numbers = lotto.getNumbers();
      MissionUtils.Console.print(`[${numbers.join(', ')}]`);
    });
  }

  printStatistics(rank) {
    MissionUtils.Console.print(PRINT.STATISTICS_TITLE);

    for (let i = 5; i >= 1; i--) {
      MissionUtils.Console.print(`${RANK[i]} - ${rank[i]}개`);
    }
  }

  printProfitRate(rate) {
    MissionUtils.Console.print(PRINT.PROFIT_RATE(rate));
  }

  printError(message) {
    MissionUtils.Console.print(message);
  }
}

export default Output;
