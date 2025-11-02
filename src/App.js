import { LottoGenerator } from "./service/LottoGenerator.js";
import { PurchaseCalculator } from "./service/PurchaseCalculator.js";
import { totalRanks } from "./service/Rank.js";
import {
  CheckBonusMatch,
  CompareCount,
  CompareVaules,
} from "./service/LottoResult.js";
import {
  InputAmountValue,
  InputBonusValue,
  InputWinningValue,
  SplitWinningValue,
} from "./view/InputView.js";
import {
  OutputLottoNumber,
  OutputLottoValue,
  OutputProfit,
  OutputStatistics,
} from "./view/OutputView.js";
import { calculateTotalPrize } from "./service/PrizeCalculate.js";
import { ProfitCalculator } from "./service/ProfitCalculator.js";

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

    const totalRank = totalRanks(
      compareCount,
      checkBonusMatch
    );

    const totalPrize = calculateTotalPrize(totalRank);

    OutputStatistics(totalRank);

    const profit = ProfitCalculator(totalPrize, amoutValue);
    OutputProfit(profit);
  }
}

export default App;
