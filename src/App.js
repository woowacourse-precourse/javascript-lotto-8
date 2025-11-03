import LottoMachine from "./service/LottoMachine.js";
import InputView from "./view/InputView.js";

class App {
  async run() {
    const purchaseAmount = await InputView.readPurchaseAmount();
    const lottoMachine = new LottoMachine(purchaseAmount);
  }
}

export default App;
