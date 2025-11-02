import { MissionUtils } from '@woowacourse/mission-utils';
import { ERROR_MESSAGE } from '../constant/index.js';

class Output {
  static printLottos(lottos) {
    MissionUtils.Console.print(`\n${lottos.length}개를 구매했습니다.`);
    MissionUtils.Console.print(`${lottos.join('\n')}`);
  }

  static printSummary(summary) {
    MissionUtils.Console.print('\n당첨 통계\n---');
    MissionUtils.Console.print(summary.join('\n'));
  }

  static printProfit(profit) {
    MissionUtils.Console.print(`총 수익률은 ${profit}%입니다.`);
  }

  static printError(message) {
    MissionUtils.Console.print(`${ERROR_MESSAGE.PREFIX} ${message}`);
  }
}

export default Output;
