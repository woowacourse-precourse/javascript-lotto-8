import { MissionUtils } from '@woowacourse/mission-utils';
import { PRIZE_MONEY, RANK, RANK_DESCRIPTION } from '../constants/lotto.js';
import LottoResult from '../models/LottoResult.js';
import Shop from '../models/Shop.js';

export default class OutputView {
  /**
   *
   * @param {Shop} shop
   */
  static printPurchase(shop) {
    MissionUtils.Console.print(`${shop.ticketsCount}개를 구매했습니다.`);
    shop.tickets.forEach((ticket) => {
      MissionUtils.Console.print(`[${ticket.numbers.join(', ')}]`);
    });
    MissionUtils.Console.print('');
  }

  /**
   *
   * @param {LottoResult} result
   */
  static printWinningStatistics(result) {
    const { rankCounts, yieldRate } = result;

    MissionUtils.Console.print('당첨 통계');
    MissionUtils.Console.print('---');

    // 5등부터 1등까지 출력
    const ranks = [
      RANK.FIFTH,
      RANK.FOURTH,
      RANK.THIRD,
      RANK.SECOND,
      RANK.FIRST,
    ];

    ranks.forEach((rank) => {
      const count = rankCounts[rank] || 0; // 각 등수별 당첨 개수
      const description = RANK_DESCRIPTION[rank]; // 각 등수별 설명
      const prize = PRIZE_MONEY[rank]; // 각 등수별 상금

      MissionUtils.Console.print(
        `${description} (${prize.toLocaleString()}원) - ${count}개`,
      );
    });

    MissionUtils.Console.print(`총 수익률은 ${yieldRate}%입니다.`);
  }

  static printError(errorMessage) {
    MissionUtils.Console.print(errorMessage);
  }
}
