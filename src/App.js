import { LottoGenerator } from "./service/LottoGenerator.js";
import { PurchaseCalculator } from "./service/PurchaseCalculator.js";
import { CompareVaules } from "./service/Result.js";
import {
  InputAmountValue,
  InputBonusValue,
  InputWinningValue,
  SplitWinningValue,
} from "./view/InputView.js";
import {
  OutputLottoNumber,
  OutputLottoValue,
} from "./view/OutputView.js";

class App {
  async run() {
    const amoutValue = await InputAmountValue();
    const lottoNumber = PurchaseCalculator(amoutValue);
    OutputLottoNumber(lottoNumber);
    const generateLotto = LottoGenerator(lottoNumber);
    OutputLottoValue(lottoNumber, generateLotto);
    const winningValue = await InputWinningValue();
    const bonusValue = await InputBonusValue();
    const splitWinngValue = await SplitWinningValue(
      winningValue
    );
    CompareVaules(
      generateLotto,
      splitWinngValue,
      bonusValue
    );
  }
}

export default App;
