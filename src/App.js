/**
 * 도전
 * 01 명확한 mvc
 * 02 TDD
 * 03 재시도 로직을 HOF로 분리
 * 04 '값을 하드 코딩하지 않는다' => Map & Enum-like로 상수 관리
*/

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