import { Console } from "@woowacourse/mission-utils";
import { LottoGenerator } from "./service/LottoGenerator.js";
import { PurchaseCalculator } from "./service/PurchaseCalculator.js";
import { Rank } from "./service/Rank.js";
import {
  CheckBonusMatch,
  CompareCount,
  CompareVaules,
} from "./service/Result.js";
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
    const compareVaules = CompareVaules(
      generateLotto,
      splitWinngValue
    );

    const compareCount = CompareCount(compareVaules);

    const checkBonusMatch = CheckBonusMatch(
      generateLotto,
      bonusValue
    );

    const rank = Rank(compareCount, checkBonusMatch);
    Console.print(rank);
  }
}

export default App;
