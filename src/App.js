import LottoView from './view/LottoView.js';
import PurchaseAmount from './domain/PurchaseAmount.js';
import LottoGenerator from './utils/LottoGenerator.js';
import WinningNumbers from './domain/WinningNumbers.js';
import BonusNumber from './domain/BonusNumber.js';
import LottoResult from './domain/LottoResult.js';
import ProfitCalculator from './utils/ProfitCalculator.js';
import { PRIZE } from './constants/lotto.js';

class App {
  async run() {
    const purchaseAmount = await this.#getPurchaseAmount();
    const lottos = LottoGenerator.generate(purchaseAmount.getLottoCount());
    LottoView.printLottos(lottos, purchaseAmount.getLottoCount());

    const winningNumbers = await this.#getWinningNumbers();
    const bonusNumber = await this.#getBonusNumber(winningNumbers);

    const result = new LottoResult(
      lottos,
      winningNumbers.getNumbers(),
      bonusNumber.value,
    );

    const stats = result.getResult();
    const order = ['FIFTH', 'FOURTH', 'THIRD', 'SECOND', 'FIRST'];
    LottoView.printStatistics(stats, order, PRIZE);

    const profitRate = ProfitCalculator.calculate(
      stats,
      purchaseAmount.getAmount(),
    );
    LottoView.printProfit(profitRate);
  }

  async #getPurchaseAmount() {
    try {
      const input = await LottoView.readPurchaseAmount();
      return new PurchaseAmount(input);
    } catch (error) {
      LottoView.printError(error);
      return this.#getPurchaseAmount();
    }
  }

  async #getWinningNumbers() {
    try {
      const input = await LottoView.readWinningNumbers();
      return new WinningNumbers(input);
    } catch (error) {
      LottoView.printError(error);
      return this.#getWinningNumbers();
    }
  }

  async #getBonusNumber(winningNumbers) {
    try {
      const input = await LottoView.readBonusNumber();
      return new BonusNumber(Number(input), winningNumbers.getNumbers());
    } catch (error) {
      LottoView.printError(error);
      return this.#getBonusNumber(winningNumbers);
    }
  }
}

export default App;
