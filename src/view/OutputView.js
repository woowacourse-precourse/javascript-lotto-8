import { Console } from "@woowacourse/mission-utils";
import { MSG } from "../constants/Const.js";

class OutputView {
  static printPurchase(tickets) {
    Console.print(`${tickets.length}${MSG.PURCHASE_SUFFIX}`);
    for (const t of tickets) {
      Console.print(`[${t.getNumbers().join(", ")}]`);
    }
  }

  static printStatistics(rankCounts, profitRate) {
    Console.print(MSG.STATS_TITLE);
    Console.print(MSG.STATS_SEPARATOR);
    Console.print(`${MSG.L3_LABEL} - ${rankCounts[4]}개`);
    Console.print(`${MSG.L4_LABEL} - ${rankCounts[3]}개`);
    Console.print(`${MSG.L5_LABEL} - ${rankCounts[2]}개`);
    Console.print(`${MSG.L2_LABEL} - ${rankCounts[1]}개`);
    Console.print(`${MSG.L1_LABEL} - ${rankCounts[0]}개`);
    Console.print(
      `${MSG.TOTAL_RATE_PREFIX} ${profitRate.toFixed(1)}${
        MSG.TOTAL_RATE_SUFFIX
      }`
    );
  }
}

export default OutputView;
