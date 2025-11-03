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

      this.draw = this.draw || new Draw({ tickets: this.numbers, });

      if(!this.draw.drawnNumber.winning){
        const winningNumbersMessage = await InputView.readWinningNumbers();
        this.draw.setWinning(winningNumbersMessage);
      }

      if(!this.draw.drawnNumber.bonus){
        const bonusNumberMessage = await InputView.readBonusNumbers();
        this.draw.setBonus(bonusNumberMessage);
      }

      this.draw.draw();

      const {
        winningResults, returnOnInvestment,
      } = this.draw;

      OutputView.printWinningResults(winningResults);
      OutputView.printReturnOnInvestment(returnOnInvestment);
    } catch (err) {
      Console.print(`[ERROR] ${err}`);
      throw err;
    }
  }
}

export default LottoController;
