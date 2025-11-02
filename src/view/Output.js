import { MissionUtils } from '@woowacourse/mission-utils';
import { ERROR_MESSAGE, OUTPUT_MESSAGE } from '../constant/index.js';

class Output {
  static printLottos(lottos) {
    MissionUtils.Console.print(OUTPUT_MESSAGE.BUY_COUNT(lottos.length));
    MissionUtils.Console.print(OUTPUT_MESSAGE.LOTTO_LIST(lottos));
  }

  static printSummary(summary) {
    MissionUtils.Console.print(OUTPUT_MESSAGE.SUMMARY_HEADER);
    MissionUtils.Console.print(OUTPUT_MESSAGE.SUMMARY_RESULT(summary));
  }

  static printProfit(profit) {
    MissionUtils.Console.print(OUTPUT_MESSAGE.PROFIT(profit));
  }

  static printError(message) {
    MissionUtils.Console.print(`${ERROR_MESSAGE.PREFIX} ${message}`);
  }
}

export default Output;
