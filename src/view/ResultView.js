import { MissionUtils } from "@woowacourse/mission-utils";
import { IO_MESSAGES, PRIZE } from "../constants/index.js";
import { formatAmount } from "../utils/index.js";

export class ResultView {
  printPurchaseCount(numberOfLottos) {
    MissionUtils.Console.print("\n");
    MissionUtils.Console.print(
      numberOfLottos + IO_MESSAGES.LABEL_PURCHASE_COUNT
    );
  }

  printLottos(lottos) {
    lottos.forEach((lotto) => {
      const sortedNumbers = this.#sortLottoNumbers(lotto.getNumbers());
      MissionUtils.Console.print(`[${sortedNumbers.join(", ")}]`);
    });
  }

  printResults(results, returnRate) {
    MissionUtils.Console.print(IO_MESSAGES.LABEL_WINNING_STATISTICS);
    this.#printRanks(results);
    this.#printReturnRate(returnRate);
  }

  #printRanks(results) {
    PRIZE.forEach(({ rank, matchCount, bonusMatch, amount }) => {
      const count = results[rank] || 0;
      const formattedAmount = formatAmount(amount);
      const message = IO_MESSAGES.TEXT_MATCH(
        matchCount,
        bonusMatch,
        count,
        formattedAmount
      );
      MissionUtils.Console.print(message);
    });
  }

  #printReturnRate(returnRate) {
    MissionUtils.Console.print(IO_MESSAGES.TEXT_TOTAL_RETURN(returnRate));
  }

  #sortLottoNumbers(numbers) {
    return [...numbers].sort((a, b) => a - b);
  }
}
