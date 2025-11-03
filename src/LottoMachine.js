import { Random } from "@woowacourse/mission-utils";
import { Console } from "@woowacourse/mission-utils";

import Lotto from "./Lotto.js";
import { LOTTO_CONFIG, OUTPUT_MESSAGES } from "./Constants.js";

class LottoMachine {
  static generateLottos(purchaseAmount) {
    const count = Math.floor(purchaseAmount / LOTTO_CONFIG.LOTTO_PRICE);
    Console.print(OUTPUT_MESSAGES.PURCHASE_RESULT(count));

    const lottos = [];
    for (let i = 0; i < count; i++) {
      const numbers = Random.pickUniqueNumbersInRange(
        LOTTO_CONFIG.MIN_NUMBER,
        LOTTO_CONFIG.MAX_NUMBER,
        LOTTO_CONFIG.LOTTO_NUMBER_COUNT
      ).sort((a, b) => a - b);
      const lotto = new Lotto(numbers);
      lottos.push(lotto);
      Console.print(`[${numbers.join(", ")}]`);
    }

    return lottos;
  }
}

export default LottoMachine;
