import { Console } from '@woowacourse/mission-utils';

import InputView from './InputView.js';
import OutputView from './OutputView.js';

import Cost from './Cost.js';
import Lottos from './Lottos.js';
import Draw from './Draw.js';

class LottoController {
  count;
  numbers;

  async start() {
    try {
      if (!this.count) {
        const costMessage = await InputView.readCost();
        const costInstance = new Cost(costMessage);
        const { count } = costInstance;
        this.count = count;

        OutputView.printCount(count);
      }

      if (!this.numbers) {
        const lottosInstance = new Lottos(this.count);
        const { numbers } = lottosInstance;
        this.numbers = numbers;

        OutputView.printNumbers(numbers);
      }

      const winningNumbersMessage = await InputView.readWinningNumbers();
      const bonusNumberMessage = await InputView.readBonusNumbers();

      const {
        winningResults, returnOnInvestment,
      } = new Draw({
        drawnNumber: {
          winning: winningNumbersMessage, bonus: bonusNumberMessage,
        },
        tickets: this.numbers,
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
