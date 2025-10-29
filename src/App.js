import { LottoGenerator } from "./service/LottoGenerator.js";
import { PurchaseCalculator } from "./service/PurchaseCalculator.js";
import { InputAmountValue } from "./view/InputView.js";
import { OutputLottoNumber } from "./view/OutputView.js";

class App {
  async run() {
    const amoutValue = await InputAmountValue();
    const lottoNumber = PurchaseCalculator(amoutValue);
    OutputLottoNumber(lottoNumber);
    LottoGenerator(lottoNumber);
  }
}

export default App;
