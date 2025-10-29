import { PurchaseCalculator } from "./service/PurchaseCalculator.js";
import { InputAmountValue } from "./view/InputView.js";

class App {
  async run() {
    const amoutValue = await InputAmountValue();
    PurchaseCalculator(amoutValue);
  }
}

export default App;
