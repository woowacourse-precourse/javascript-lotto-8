import { Console } from "@woowacourse/mission-utils";

import { LottoGenerator } from "../service/LottoGenerator.js";
import { PurchaseCalculator } from "../service/PurchaseCalculator.js";
import { totalRanks } from "../service/Rank.js";

import {
  CheckBonusResult,
  CompareCount,
  CompareValues,
} from "../service/LottoResult.js";

import {
  InputAmountValue,
  InputBonusValue,
  InputWinningValue,
} from "../view/InputView.js";
import {
  OutputLottoNumber,
  OutputLottoValue,
  OutputProfit,
  OutputStatistics,
} from "../view/OutputView.js";

import { calculateTotalPrize } from "../service/PrizeCalculate.js";
import { ProfitCalculator } from "../service/ProfitCalculator.js";

import {
  parseAmount,
  validateAmount,
  parseWinningInput,
  parseBonusInput,
  validateNumbersArray,
  validateBonus,
} from "../validate/Validator.js";
import Winning from "../model/Winning.js";

class LottoController {
  async run() {
    const amount = await this.#askAmount();

    const lottoCount = PurchaseCalculator(amount);
    OutputLottoNumber(lottoCount);
    const generateLotto = LottoGenerator(lottoCount);
    OutputLottoValue(lottoCount, generateLotto);

    const winningNumbers = await this.#askWinningNumbers();

    const bonusNumber = await this.#askBonus(
      winningNumbers
    );

    const winning = new Winning(
      winningNumbers,
      bonusNumber
    );

    const winningArrays = CompareValues(
      generateLotto,
      winning.getNumbers()
    );
    const winningCounts = CompareCount(winningArrays);
    const bonusResult = CheckBonusResult(
      generateLotto,
      winning.getBonus()
    );

    const totalRank = totalRanks(
      winningCounts,
      bonusResult
    );
    const totalPrize = calculateTotalPrize(totalRank);
    const profitRate = ProfitCalculator(totalPrize, amount);

    OutputStatistics(totalRank);
    OutputProfit(profitRate);
  }

  async #askAmount() {
    while (true) {
      try {
        const raw = await InputAmountValue();
        const parsed = parseAmount(raw);
        validateAmount(parsed);
        return parsed;
      } catch (e) {
        Console.print(e.message);
      }
    }
  }

  async #askWinningNumbers() {
    while (true) {
      const winRaw = await InputWinningValue();
      const wins = parseWinningInput(winRaw);
      validateNumbersArray(wins, "당첨 번호");
      return wins;
    }
  }

  async #askBonus(winningNumbers) {
    while (true) {
      const bonusRaw = await InputBonusValue();
      const bonus = parseBonusInput(bonusRaw);
      validateBonus(bonus, winningNumbers);
      return bonus;
    }
  }
}

export default LottoController;
