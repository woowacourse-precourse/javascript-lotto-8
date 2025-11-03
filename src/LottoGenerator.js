import { Random } from "@woowacourse/mission-utils";
import Lotto from "./Lotto.js";

class LottoGenerator {
  static generateLotto() {
    const numbers = Random.pickUniqueNumbersInRange(1, 45, 6);
    return new Lotto(numbers.sort((a, b) => a - b));
  }

  static generateLottos(purchaseAmount) {
    const lottoCount = purchaseAmount / 1000;
    const lottos = [];
    for (let i = 0; i < lottoCount; i++) {
      lottos.push(LottoGenerator.generateLotto());
    }
    return lottos;
  }
}

export default LottoGenerator;

