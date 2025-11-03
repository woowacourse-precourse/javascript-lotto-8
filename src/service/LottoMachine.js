import { MissionUtils } from "@woowacourse/mission-utils";
import Lotto from "../model/Lotto.js";

class LottoMachine {
  #lottoBundle;

  constructor(purchaseAmount) {
    this.lottoCount = purchaseAmount / 1000;
    this.#lottoBundle = this.#generateLottos();
  }

  #generateLottos() {
    const lottoBundle = [];
    for (let i = 0; i < this.lottoCount; i++) {
      const numbers = this.#generateRandomNumbers();
      lottoBundle.push(new Lotto(numbers));
    }

    return lottoBundle;
  }

  #generateRandomNumbers() {
    const numbers = MissionUtils.Random.pickUniqueNumbersInRange(1, 45, 6);
    return numbers.sort((a, b) => a - b);
  }

  getLottos() {
    return this.#lottoBundle;
  }
}

export default LottoMachine;
