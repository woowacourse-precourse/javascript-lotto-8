import { Console } from "@woowacourse/mission-utils";

import InputView from "./InputView.js";
import Validator from "./Validator.js";
import LottoMachine from "./LottoMachine.js";
import RankCalculator from "./RankCalculator.js";
import OutputView from "./OutputView.js";

class App {
  async run() {
    try {
      const purchaseAmount = await InputView.readPurchaseAmount();
      Validator.Input(purchaseAmount);

      const lottos = LottoMachine.generateLottos(purchaseAmount);

      const winningNumbers = await InputView.readWinningNumbers();
      Validator.WinningNumbers(winningNumbers);

      const bonusNumber = await InputView.readBonusNumber();
      Validator.BonusNumber(bonusNumber, winningNumbers);

      const rankCounts = RankCalculator.calculateResults(
        lottos,
        winningNumbers,
        bonusNumber
      );

      OutputView.printResults(rankCounts, purchaseAmount);
    } catch (error) {
      Console.print(error.message);
    }
  }
}

export default App;
