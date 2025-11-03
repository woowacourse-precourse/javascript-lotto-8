/**
 * 도전
 * 01 명확한 mvc
 * 02 TDD
 * 03 재시도 로직을 HOF로 분리
 * 04 '값을 하드 코딩하지 않는다' => Map & Enum-like로 상수 관리
*/

import InputView from './View/InputView.js';
import { retryOnFailure } from './utils.js';

class App {
  async run() {
    const purchaseAmount = await retryOnFailure(InputView.readPurchaseAmount);

    const winningNumbers = await retryOnFailure(InputView.readWinningNumbers);
    
    const bonusNumber = await retryOnFailure(() =>InputView.readBonusNumber(winningNumbers),);
  }
}

export default App;