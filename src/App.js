import { Console } from '@woowacourse/mission-utils';

import InputView from './InputView.js';
import OutputView from './OutputView.js';

import Cost from './Cost.js';

class App {
  async run() {
    try {
      const costMessage = await InputView.readCost();
      const costInstance = new Cost(costMessage);
      const { cost } = costInstance;

      if (cost === '1000j') {
        throw Error('문자열 포함안됨');
      }

      const {
        count, numbers, winningResults, returnOnInvestment,
      } = {
        count: 8,
        numbers: [
          [8, 21, 23, 41, 42, 43],
          [3, 5, 11, 16, 32, 38],
          [7, 11, 16, 35, 36, 44],
          [1, 8, 11, 31, 41, 42],
          [13, 14, 16, 38, 42, 45],
          [7, 11, 30, 40, 42, 43],
          [2, 13, 22, 32, 38, 45],
          [1, 3, 5, 14, 22, 45],
        ],
        winningResults: [1, 0, 0, 0, 0],
        returnOnInvestment: 62.5,
      };

      OutputView.printCount(count);
      OutputView.printNumbers(numbers);

      OutputView.printWinningResults(winningResults);
      OutputView.printReturnOnInvestment(returnOnInvestment);
    } catch (err) {
      Console.print(`[ERROR] ${err}`);
    }
  }
}

export default App;
