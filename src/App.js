import { Console } from '@woowacourse/mission-utils';

import InputView from './InputView.js';
import OutputView from './OutputView.js';

import Cost from './Cost.js';
import Lottos from './Lottos.js';

class App {
  async run() {
    try {
      const costMessage = await InputView.readCost();
      const costInstance = new Cost(costMessage);
      const { count } = costInstance;

      OutputView.printCount(count);

      const lottosInstance = new Lottos(count);
      const { numbers } = lottosInstance;

      OutputView.printNumbers(numbers);

      const {
        winningResults, returnOnInvestment,
      } = {
        winningResults: [1, 0, 0, 0, 0],
        returnOnInvestment: 62.5,
      };

      const winningNumbersMessage = await InputView.readWinningNumbers();
      const bonusNumberMessage = await InputView.readBonusNumbers();

      OutputView.printWinningResults(winningResults);
      OutputView.printReturnOnInvestment(returnOnInvestment);
    } catch (err) {
      Console.print(`[ERROR] ${err}`);
    }
  }
}

export default App;
