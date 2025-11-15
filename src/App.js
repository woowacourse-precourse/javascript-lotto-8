import { retryOnFailure } from './utils.js';
import { InputView, OutputView } from './View/index.js';
import LottoIssuer from './LottoIssuer.js';
import LottoCalculator from './LottoCalculator.js';

class App {
  async run() {
    const purchaseAmount = await retryOnFailure(InputView.readPurchaseAmount);
    const winningNumbers = await retryOnFailure(InputView.readWinningNumbers);
    const bonusNumber = await retryOnFailure(() =>InputView.readBonusNumber(winningNumbers),);

    const lottos = LottoIssuer.publishLottos(purchaseAmount);
    OutputView.printLottos(lottos);

    const statistics = LottoCalculator.calculate(
      lottos,
      winningNumbers,
      bonusNumber,
    );

    const returnRate = LottoCalculator.calculateReturnRate(
      statistics,
      purchaseAmount,
    );

    OutputView.printStatistics(statistics);
    
    OutputView.printReturnRate(returnRate);
  }
}

export default App;