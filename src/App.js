import { Console } from "@woowacourse/mission-utils";
import InputHandler from "./InputHandler.js";
import LottoGenerator from "./LottoGenerator.js";
import LottoOutput from "./LottoOutput.js";
import LottoRank from "./LottoRank.js";

class App {
  constructor() {
    this.inputHandler = new InputHandler();
  }

  async run() {
    try {
      const purchaseAmount = await this.inputHandler.readPurchaseAmount();
      const lottos = LottoGenerator.generateLottos(purchaseAmount);
      LottoOutput.printPurchaseResult(lottos);
      const winningNumbers = await this.inputHandler.readWinningNumbers();
      const bonusNumber = await this.inputHandler.readBonusNumber(
        winningNumbers
      );
      const ranks = this.compareLottos(lottos, winningNumbers, bonusNumber);
      LottoOutput.printStatistics(ranks, purchaseAmount);
    } catch (error) {
      Console.print(error.message);
    }
  }

  compareLottos(lottos, winningNumbers, bonusNumber) {
    const ranks = [];
    lottos.forEach((lotto) => {
      const matchCount = lotto.countMatchingNumbers(winningNumbers);
      const hasBonus = lotto.hasBonusNumber(bonusNumber);
      const rank = LottoRank.determineRank(matchCount, hasBonus);
      if (rank) {
        ranks.push(rank);
      }
    });
    return ranks;
  }
}

export default App;
