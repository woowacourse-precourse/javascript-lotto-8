import { MissionUtils } from '@woowacourse/mission-utils';

class Output {
  static #RANK_MESSAGES = [
    { rank: 5, message: '3개 일치 (5,000원)' },
    { rank: 4, message: '4개 일치 (50,000원)' },
    { rank: 3, message: '5개 일치 (1,500,000원)' },
    { rank: 2, message: '5개 일치, 보너스 볼 일치 (30,000,000원)' },
    { rank: 1, message: '6개 일치 (2,000,000,000원)' },
  ];

  static printLottos(lottos) {
    MissionUtils.Console.print(`${lottos.length}개를 구매했습니다.`);

    lottos.forEach((lotto) => {
      MissionUtils.Console.print(`[${lotto.getNumbers().join(', ')}]`);
    });
  }

  static printWinningStatistics(winningRecords, profitRate) {
    MissionUtils.Console.print('당첨 통계');
    MissionUtils.Console.print('---');

    this.#RANK_MESSAGES.forEach(({ rank, message }) => {
      const count = winningRecords[rank] ?? 0;
      MissionUtils.Console.print(`${message} - ${count}개`);
    });

    MissionUtils.Console.print(`총 수익률은 ${profitRate}입니다.`);
  }
}

export default Output;
