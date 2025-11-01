import Input from './Input.js';
import LottoManager from './LottoManager.js';
import Output from './Output.js';

class App {
  async run() {
    const amount = await Input.readPurchaseAmount();
    const lottoManager = new LottoManager();
    const lottos = await lottoManager.buyLottos(amount);

    Output.printLottos(lottos);

    const { winningNumbers, bonusNumber } = await this.#getWinningNumbersAndBonusNumber();
    const winningRecords = lottoManager.calculateWinningStatistics(winningNumbers, bonusNumber);
    const profitRate = lottoManager.calculateProfitRate(winningRecords, amount);

    Output.printWinningStatistics(winningRecords, profitRate);
  }

  async #getWinningNumbersAndBonusNumber() {
    const winningNumbers = await Input.readWinningNumbers();
    const bonusNumber = await Input.readBonusNumber(winningNumbers);

    return { winningNumbers, bonusNumber };
  }
}

export default App;
