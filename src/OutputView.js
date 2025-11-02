import { Console } from '@woowacourse/mission-utils';
import { RANK_KEYS, STATISTICS_MESSAGES } from './Constants.js';

class OutputView {
  /**
   * 구매한 로또 개수와 번호 목록을 출력합니다.
   * @param {Lotto[]} lottos - Lotto 객체 배열
   */
  static printIssuedLottos(lottos) {
    Console.print(`\n${lottos.length}개를 구매했습니다.`);

    lottos.forEach((lotto) => {
      const numbers = lotto.getNumbers();
      Console.print(`[${numbers.join(', ')}]`);
    });
  }

  /**
   * 당첨 통계 헤더를 출력합니다.
   */
  static printStatisticsHeader() {
    Console.print('\n당첨 통계');
    Console.print('---');
  }

  /**
   * 당첨 통계(5등~1등)를 순서대로 출력합니다.
   * @param {object} statistics - 등수별 당첨 횟수 객체
   */
  static printStatistics(statistics) {
    RANK_KEYS.forEach((rank) => {
      const message = STATISTICS_MESSAGES[rank];
      const count = statistics[rank];
      Console.print(`${message} - ${count}개`);
    });
  }

  /**
   * 최종 수익률을 출력합니다. (소수점 첫째 자리까지)
   * @param {number} profitRate - 수익률 숫자 (예: 62.5)
   */
  static printProfitRate(profitRate) {
    const formattedRate = profitRate.toLocaleString('ko-KR', {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1,
    });
    Console.print(`총 수익률은 ${formattedRate}%입니다.`);
  }
}

export default OutputView;
