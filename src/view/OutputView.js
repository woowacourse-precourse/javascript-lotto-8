import { Console } from "@woowacourse/mission-utils";

class OutputView {
  static printPurchase(tickets) {
    Console.print(`${tickets.length}개를 구매했습니다.`);
    for (const t of tickets) {
      Console.print(`[${t.getNumbers().join(", ")}]`);
    }
  }

  static printStatistics(rankCounts, profitRate) {
    Console.print("당첨 통계");
    Console.print("---");
    Console.print(`3개 일치 (5,000원) - ${rankCounts[4]}개`);
    Console.print(`4개 일치 (50,000원) - ${rankCounts[3]}개`);
    Console.print(`5개 일치 (1,500,000원) - ${rankCounts[2]}개`);
    Console.print(
      `5개 일치, 보너스 볼 일치 (30,000,000원) - ${rankCounts[1]}개`
    );
    Console.print(`6개 일치 (2,000,000,000원) - ${rankCounts[0]}개`);
    Console.print(`총 수익률은 ${profitRate}%입니다.`);
  }
}

export default OutputView;
