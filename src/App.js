import { MissionUtils } from "@woowacourse/mission-utils";
import InputView from "./InputView.js";
import OutputView from "./OutputView.js";
import LottoController from "./LottoController.js";
import { winningResult, getReturnRate } from "./Rank.js";

class App {
  async run() {
    try {
      const purchaseInput = await InputView.readPurchaseInput();
      const lottoCount = LottoController.calculateLottoCount(purchaseInput);
      OutputView.printLottoCount(lottoCount);

      const lottoArray = LottoController.generateLottos(lottoCount);
      OutputView.printLottoInfo(lottoArray);

      const winningNumbers = await InputView.readWinningNumbersInput();

      const bonusNumber = await InputView.readBonusNumberInput(winningNumbers);

      const { counts, winningAmount } = winningResult(
        lottoArray,
        winningNumbers,
        bonusNumber
      );

      const returnRate = getReturnRate(winningAmount, lottoCount);
      OutputView.printStates(counts, returnRate);
    } catch (error) {
      MissionUtils.Console.print(`ERROR : ${error.message}`);
    }
  }
}

export default App;
