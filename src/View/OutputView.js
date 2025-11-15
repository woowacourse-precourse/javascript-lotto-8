
import { Console } from '@woowacourse/mission-utils';
import { OUTPUT_MESSAGE, PRIZE_MONEY } from '../Constant.js';

const OutputView = {
  printLottos(lottos) {
    Console.print(OUTPUT_MESSAGE.PURCHASE_COUNT(lottos.length));

    lottos.forEach(lotto => {
      const numbers = lotto.getNumbers();
      Console.print(`[${numbers.join(', ')}]`);
    });
  },

  printStatistics(statistics) {
    Console.print(OUTPUT_MESSAGE.STATISTICS_HEADER);

    Console.print(
      OUTPUT_MESSAGE.STATISTICS_BODY(
        3,
        PRIZE_MONEY.get(3),
        statistics.get(3), 
      ),
    );
    
    Console.print(
      OUTPUT_MESSAGE.STATISTICS_BODY(
        4,
        PRIZE_MONEY.get(4),
        statistics.get(4),
      ),
    );

    Console.print(
      OUTPUT_MESSAGE.STATISTICS_BODY(
        5,
        PRIZE_MONEY.get(5),
        statistics.get(5),
      ),
    );

    Console.print(
      OUTPUT_MESSAGE.STATISTICS_BODY_BONUS(
        PRIZE_MONEY.get('BONUS'),
        statistics.get('BONUS'),
      ),
    );

    Console.print(
      OUTPUT_MESSAGE.STATISTICS_BODY(
        6,
        PRIZE_MONEY.get(6),
        statistics.get(6),
      ),
    );
  },

  printReturnRate(returnRate) {
    Console.print(OUTPUT_MESSAGE.TOTAL_RETURN(returnRate));
  },
};

export default OutputView;