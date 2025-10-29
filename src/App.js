import { InputView } from "./View/InputView.js";
import OutputView from "./View/OutputView.js";

class App {
  async run() {
    const PURCHASE_AMOUNT = await InputView.readPurchaseAmount();
    
    const LOTTO_COUNT = PURCHASE_AMOUNT / 1000;

    OutputView.printLottoNumbers(LOTTO_COUNT);
    OutputView.printLottoTickets(LOTTO_COUNT);
  }
}

export default App;
