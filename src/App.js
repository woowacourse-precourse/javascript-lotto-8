import IOService from "./IOService.js";
import LottoService from "./LottoService.js";
import Parser from "./Parser.js";
import WinningService from "./WinningService.js";

class App {
  async run() {
    try {
      const purchaseAmountInput = await IOService.getPurchaseAmountInput();
      const purchaseAmount = Parser.parsePurchaseAmount(purchaseAmountInput);

      const lottoService = new LottoService();

      const amountOfLotto =
        lottoService.getAmountOfLottoByPayment(purchaseAmount);
      const boughtLottos = lottoService.buyLottos(amountOfLotto);
      IOService.displayBoughtLottos(boughtLottos);

      const winningNumbersInput = await IOService.getWinningNumbersInput();
      const winningNumbers = Parser.parseWinningNumbers(winningNumbersInput);

      const bonusNumberInput = await IOService.getBonusNumberInput();
      const bonusNumber = Parser.parseBonusNumber(bonusNumberInput);

      const winningResult = WinningService.calculateWinningResults(
        boughtLottos.map((lotto) => lotto.getNumbers()),
        winningNumbers,
        bonusNumber,
      );
      const earningRate = WinningService.calculateEarningRate(
        winningResult,
        purchaseAmount,
      );

      IOService.displayWinningResult(winningResult, earningRate);
    } catch (error) {
      IOService.displayErrorMessage(error.message);
    }
  }
}

export default App;
