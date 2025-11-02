import { LottoGenerator } from "../service/LottoGenerator.js";
import { PurchaseCalculator } from "../service/PurchaseCalculator.js";
import { totalRanks } from "../service/Rank.js";

import {
  CheckBonusResult,
  CompareCount,
  CompareVaules,
} from "../service/LottoResult.js";

import {
  InputAmountValue,
  InputBonusValue,
  InputWinningValue,
  SplitWinningValue,
} from "../view/InputView.js";

import {
  OutputLottoNumber,
  OutputLottoValue,
  OutputProfit,
  OutputStatistics,
} from "../view/OutputView.js";

import { calculateTotalPrize } from "../service/PrizeCalculate.js";
import { ProfitCalculator } from "../service/ProfitCalculator.js";

class LottoController {
  async run() {
    const amountValue = await InputAmountValue();

    const lottoCount = PurchaseCalculator(amountValue);
    OutputLottoNumber(lottoCount);

    const generateLotto = LottoGenerator(lottoCount);
    OutputLottoValue(lottoCount, generateLotto);

    const winningInput = await InputWinningValue();
    const bounusNumber = await InputBonusValue();
    const winningNumber = await SplitWinningValue(
      winningInput
    );

    const winningArrays = CompareVaules(
      generateLotto,
      winningNumber
    );
    const winningCounts = CompareCount(winningArrays);
    const bonusResult = CheckBonusResult(
      generateLotto,
      bounusNumber
    );

    const totalRank = totalRanks(
      winningCounts,
      bonusResult
    );
    const totalPrize = calculateTotalPrize(totalRank);
    const profitRate = ProfitCalculator(
      totalPrize,
      amountValue
    );

    OutputStatistics(totalRank);
    OutputProfit(profitRate);
  }
}

export default LottoController;
