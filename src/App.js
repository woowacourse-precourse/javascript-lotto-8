import { Console } from "@woowacourse/mission-utils";

import ChaseAmount from "./ChaseAmout.js";
import LottoGenerator from "./LottoGenerator.js";
import WinningNumbers from "./WinningNumbers.js";
import ResultPrinter from "./ResultPrinter.js";

class App {
  async run() {
    try{
      const lottoCount = await ChaseAmount.getPurchaseAmount();
      const lottoBasket = LottoGenerator.generateLottos(lottoCount);
      const { winningLotto, bonusNumber } = await WinningNumbers.getWinningNumbers();
      ResultPrinter.printLottoResults(lottoBasket, winningLotto, bonusNumber, lottoCount);
    } catch (error) {
      Console.print(error.message);
    }
  }
}
export default App;
