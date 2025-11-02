import IOService from "./IOService.js";
import LottoService from "./LottoService.js";

class App {
  async run() {
    // const purchaseAmountInput = await IOService.getPurchaseAmountInput();
    const purchaseAmountInput = 4000;
    const lottoService = new LottoService();
    const amountOfLotto =
      lottoService.getAmountOfLottoByPayment(+purchaseAmountInput);
    const boughtLottos = lottoService.buyLottos(amountOfLotto);
    IOService.displayBoughtLottos(boughtLottos);
  }
}

export default App;
