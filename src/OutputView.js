import { MissionUtils } from "@woowacourse/mission-utils";
import { OUTPUT_MESSAGE } from "./messages.js";

export default class OutputView {
  static printLottoCount(lottoCount) {
    MissionUtils.Console.print(
      `\n${lottoCount}${OUTPUT_MESSAGE.PURCHASE_LOTTO_COUNT_OUTPUT}`
    );
  }
}
