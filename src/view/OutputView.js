import { Console } from '@woowacourse/mission-utils';
import { WINNING_CRITERIA } from '../utils/constants.js';

class OutputView {
  static printLottoPurchaseResult(lottos) {
    Console.print(`\n${lottos.length}개를 구매했습니다.`);
    lottos.forEach((lotto) => {
      Console.print(lotto.getSortedNumbersString());
    });
  }

  static #printStatisticLine(rank, count) {
    Console.print(`${rank.text} - ${count}개`);
  }

  static printWinningStatistics(statistics) {
    Console.print('\n당첨 통계');
    Console.print('---');

    // 역순 배열을 사용해 5등 -> 1등 순서로 출력
    WINNING_CRITERIA.slice().reverse().forEach((rank) => {
      const count = statistics[rank.text] || 0;
      this.#printStatisticLine(rank, count);
    });
  }

  static printProfitRate(rate) {
    Console.print(`총 수익률은 ${rate}%입니다.`);
  }
}

export default OutputView;