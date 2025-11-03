import { Console } from "@woowacourse/mission-utils";

import { PRIZES } from "./Constants.js";

class OutputView {
  static printResults(rankCounts, purchaseAmount) {
    Console.print("\n당첨 통계");
    Console.print("---");
    Console.print(`3개 일치 (5,000원) - ${rankCounts[5]}개`);
    Console.print(`4개 일치 (50,000원) - ${rankCounts[4]}개`);
    Console.print(`5개 일치 (1,500,000원) - ${rankCounts[3]}개`);
    Console.print(
      `5개 일치, 보너스 볼 일치 (30,000,000원) - ${rankCounts[2]}개`
    );
    Console.print(`6개 일치 (2,000,000,000원) - ${rankCounts[1]}개`);

    // 수익률 계산
    let totalPrize = 0;
    for (let rank = 1; rank <= 5; rank++) {
      totalPrize += rankCounts[rank] * PRIZES[rank];
    }

    const profitRate = ((totalPrize / purchaseAmount) * 100).toFixed(1);
    Console.print(`총 수익률은 ${profitRate}%입니다.`);
  }
}

export default OutputView;
