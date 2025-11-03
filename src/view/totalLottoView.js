import { MissionUtils } from "@woowacourse/mission-utils";
import { OUTPUT_MESSAGE } from "../constant/message.js";

const Console = MissionUtils.Console;

/**
 * 
 * @param {Array} lottos 
 */
export function printLottos(lottos) {

  Console.print(OUTPUT_MESSAGE.BUY_LOTTO(lottos.length));

  for (let i = 0; i < lottos.length; i++) {
    const lotto = lottos[i];
    Console.print(OUTPUT_MESSAGE.CHECK_LOTTO(lotto.getNums()));
  }
}
