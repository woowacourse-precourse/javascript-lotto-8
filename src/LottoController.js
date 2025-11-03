import { Console } from '@woowacourse/mission-utils';

import InputView from './InputView.js';
import OutputView from './OutputView.js';

import Cost from './Cost.js';
import Lottos from './Lottos.js';
import Draw from './Draw.js';

class LottoController {
  async start() {
    try {
      const costMessage = await InputView.readCost();
      const costInstance = new Cost(costMessage);
      const { count } = costInstance;

      OutputView.printCount(count);

      const lottosInstance = new Lottos(count);
      const { numbers } = lottosInstance;

      OutputView.printNumbers(numbers);

      const winningNumbersMessage = await InputView.readWinningNumbers();
      const bonusNumberMessage = await InputView.readBonusNumbers();

      const {
        winningResults, returnOnInvestment,
      } = new Draw({
        drawnNumber: {
          winning: winningNumbersMessage, bonus: bonusNumberMessage,
        },
        tickets: numbers,
      });

      OutputView.printWinningResults(winningResults);
      OutputView.printReturnOnInvestment(returnOnInvestment);
    } catch (err) {
      Console.print(`[ERROR] ${err}`);
      throw err;
    }
  }
}

export default LottoController;
