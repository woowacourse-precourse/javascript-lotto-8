import { MissionUtils } from "@woowacourse/mission-utils";
import { OUTPUT_MESSAGE } from "./messages.js";

export default class OutputView {
  static printLottoCount(lottoCount) {
    MissionUtils.Console.print(
      `\n${lottoCount}${OUTPUT_MESSAGE.PURCHASE_LOTTO_COUNT_OUTPUT}`
    );
  }

  static printLottoInfo(lottoArray) {
    for (let lotto of lottoArray)
      MissionUtils.Console.print(`[${lotto.getNumbers().join(", ")}]`);
  }

  static printStates(counts, returnRate) {
    MissionUtils.Console.print("\n당첨 통계");
    MissionUtils.Console.print("---");
    MissionUtils.Console.print(`3개 일치 (5,000원) - ${counts["FIFTH"]}개`);
    MissionUtils.Console.print(`4개 일치 (50,000원) - ${counts["FOURTH"]}개`);
    MissionUtils.Console.print(`5개 일치 (1,500,000원) - ${counts["THIRD"]}개`);
    MissionUtils.Console.print(
      `5개 일치, 보너스 볼 일치 (30,000,000원) - ${counts["SECOND"]}개`
    );
    MissionUtils.Console.print(
      `6개 일치 (2,000,000,000원) - ${counts["FIRST"]}개`
    );

    MissionUtils.Console.print(`총 수익률은 ${returnRate.toFixed(1)}%입니다.`);
  }
}
