import { MissionUtils } from '@woowacourse/mission-utils';

export default class OutputView {
  static MESSAGES = {
    PURCHASE_COUNT: '개를 구매했습니다.',
    STATISTICS_HEADER: '\n당첨 통계',
    STATISTICS_DIVIDER: '---',
    PROFIT_RATE_PREFIX: '총 수익률은 ',
    PROFIT_RATE_SUFFIX: '%입니다.',
  };

  static RANK_MESSAGES = {
    RANK_3: '3개 일치 (5,000원)',
    RANK_4: '4개 일치 (50,000원)',
    RANK_5: '5개 일치 (1,500,000원)',
    RANK_5_BONUS: '5개 일치, 보너스 볼 일치 (30,000,000원)',
    RANK_6: '6개 일치 (2,000,000,000원)',
  };

  /**
   * 발행한 로또 수량과 번호를 출력합니다.
   * @param {number} count - 발행한 로또 수량
   * @param {Lotto[]} lottos - 로또 배열
   */
  static printPurchasedLottos(count, lottos) {
    MissionUtils.Console.print(`${count}${this.MESSAGES.PURCHASE_COUNT}`);
    lottos.forEach((lotto) => {
      MissionUtils.Console.print(`[${lotto.numbers.join(', ')}]`);
    });
    MissionUtils.Console.print('');
  }

  /**
   * 당첨 통계를 출력합니다.
   * @param {Object} statistics - 등급별 당첨 개수 객체
   */
  static printStatistics(statistics) {
    MissionUtils.Console.print(this.MESSAGES.STATISTICS_HEADER);
    MissionUtils.Console.print(this.MESSAGES.STATISTICS_DIVIDER);

    const ranks = [
      { key: 'rank3', message: this.RANK_MESSAGES.RANK_3 },
      { key: 'rank4', message: this.RANK_MESSAGES.RANK_4 },
      { key: 'rank5', message: this.RANK_MESSAGES.RANK_5 },
      { key: 'rank5Bonus', message: this.RANK_MESSAGES.RANK_5_BONUS },
      { key: 'rank6', message: this.RANK_MESSAGES.RANK_6 },
    ];

    ranks.forEach(({ key, message }) => {
      MissionUtils.Console.print(`${message} - ${statistics[key]}개`);
    });
  }

  /**
   * 총 수익률을 출력합니다.
   * @param {string} rate - 수익률 (문자열)
   */
  static printProfitRate(rate) {
    MissionUtils.Console.print(
      `${this.MESSAGES.PROFIT_RATE_PREFIX}${rate}${this.MESSAGES.PROFIT_RATE_SUFFIX}`
    );
  }

  /**
   * 에러 메시지를 출력합니다.
   * @param {string} message - 에러 메시지
   */
  static printError(message) {
    MissionUtils.Console.print(message);
  }
}
