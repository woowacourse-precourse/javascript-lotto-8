import { Console } from '@woowacourse/mission-utils';
import { WINNING_RANKS } from './Constants.js';

function formatPrize(prize) {
  return prize.toLocaleString('ko-KR');
}

const OutputView = {
  printPurchaseCount(count) {
    Console.print(`\n${count}개를 구매했습니다.`);
  },

  printLottos(lottos) {
    lottos.forEach(lotto => {
      Console.print(`[${lotto.getNumbers().join(', ')}]`);
    });
  },

  printStatistics(results) {
    Console.print('\n당첨 통계\n---');
    
    const R = WINNING_RANKS;

    Console.print(`3개 일치 (${formatPrize(R.FIFTH.prize)}원) - ${results[R.FIFTH.name]}개`);
    Console.print(`4개 일치 (${formatPrize(R.FOURTH.prize)}원) - ${results[R.FOURTH.name]}개`);
    Console.print(`5개 일치 (${formatPrize(R.THIRD.prize)}원) - ${results[R.THIRD.name]}개`);
    Console.print(`5개 일치, 보너스 볼 일치 (${formatPrize(R.SECOND.prize)}원) - ${results[R.SECOND.name]}개`);
    Console.print(`6개 일치 (${formatPrize(R.FIRST.prize)}원) - ${results[R.FIRST.name]}개`);
  },

  printProfitRate(profitRate) {
    Console.print(`총 수익률은 ${profitRate}%입니다.`);
  },

  printError(message) {
    Console.print(message);
  },
};

export default OutputView;