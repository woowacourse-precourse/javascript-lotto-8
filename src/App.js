import IOService from "./IOService.js";
import LottoService from "./LottoService.js";
import Parser from "./Parser.js";

class App {
  async run() {
    // const purchaseAmountInput = await IOService.getPurchaseAmountInput();
    const purchaseAmountInput = 4000;
    const lottoService = new LottoService();
    const amountOfLotto =
      lottoService.getAmountOfLottoByPayment(+purchaseAmountInput);
    const boughtLottos = lottoService.buyLottos(amountOfLotto);
    IOService.displayBoughtLottos(boughtLottos);

    const winningNumbersInput = await IOService.getWinningNumbersInput();
    const winningNumbers = Parser.parseWinningNumbers(winningNumbersInput);

    const bonusNumberInput = await IOService.getBonusNumberInput();
    const bonusNumber = Parser.parseBonusNumber(bonusNumberInput);
  }
}

export default App;
