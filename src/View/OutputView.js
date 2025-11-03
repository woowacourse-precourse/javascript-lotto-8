
import { Console } from '@woowacourse/mission-utils';
import { OUTPUT_MESSAGE } from '../Constant.js';

const OutputView = {
  printLottos(lottos) {
    Console.print(OUTPUT_MESSAGE.PURCHASE_COUNT(lottos.length));

    lottos.forEach(lotto => {
      const numbers = lotto.getNumbers();
      Console.print(`[${numbers.join(', ')}]`);
    });
  },

};

export default OutputView;