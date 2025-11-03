import { Console } from "@woowacourse/mission-utils";
import LottoRank from "./LottoRank.js";
import LottoProfit from "./LottoProfit.js";

class LottoOutput {
  static printPurchaseResult(lottos) {
    Console.print("");
    Console.print(`${lottos.length}개를 구매했습니다.`);
    lottos.forEach((lotto) => {
      LottoOutput.printLottoNumbers(lotto);
    });
  }

  static printLottoNumbers(lotto) {
    const numbers = lotto.getNumbers();
    const formattedNumbers = LottoOutput.formatNumbers(numbers);
    Console.print(formattedNumbers);
  }

  static formatNumbers(numbers) {
    return `[${numbers.join(", ")}]`;
  }

  static printStatistics(ranks, purchaseAmount) {
    Console.print("");
    Console.print("당첨 통계");
    Console.print("---");
    LottoOutput.printRankStatistics(LottoRank.FIFTH, ranks);
    LottoOutput.printRankStatistics(LottoRank.FOURTH, ranks);
    LottoOutput.printRankStatistics(LottoRank.THIRD, ranks);
    LottoOutput.printRankStatistics(LottoRank.SECOND, ranks);
    LottoOutput.printRankStatistics(LottoRank.FIRST, ranks);
    LottoOutput.printProfitRate(ranks, purchaseAmount);
  }

  static printProfitRate(ranks, purchaseAmount) {
    const totalPrize = LottoProfit.calculateTotalPrize(ranks);
    const profitRate = LottoProfit.calculateProfitRate(
      totalPrize,
      purchaseAmount
    );
    const formattedProfitRate = LottoProfit.formatProfitRate(profitRate);
    Console.print(`총 수익률은 ${formattedProfitRate}%입니다.`);
  }

  static printRankStatistics(rank, ranks) {
    const count = LottoOutput.countRank(rank, ranks);
    const description = LottoRank.getRankDescription(rank);
    const formattedPrize = LottoRank.formatPrize(rank.prize);
    Console.print(
      `${description} (${formattedPrize}원) - ${count}개`
    );
  }

  static countRank(targetRank, ranks) {
    return ranks.filter((rank) => rank === targetRank).length;
  }
}

export default LottoOutput;

