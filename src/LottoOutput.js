import { Console } from "@woowacourse/mission-utils";
import LottoRank from "./LottoRank.js";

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

  static printStatistics(ranks) {
    Console.print("");
    Console.print("당첨 통계");
    Console.print("---");
    LottoOutput.printRankStatistics(LottoRank.FIFTH, ranks);
    LottoOutput.printRankStatistics(LottoRank.FOURTH, ranks);
    LottoOutput.printRankStatistics(LottoRank.THIRD, ranks);
    LottoOutput.printRankStatistics(LottoRank.SECOND, ranks);
    LottoOutput.printRankStatistics(LottoRank.FIRST, ranks);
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

