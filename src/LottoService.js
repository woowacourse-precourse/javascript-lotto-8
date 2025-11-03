import { MissionUtils } from "@woowacourse/mission-utils";
import Lotto from "./Lotto.js";

class LottoService {
  buyLotto() {
    const randomNumArr = MissionUtils.Random.pickUniqueNumbersInRange(
      Lotto.NUMBER_RANGE_MIN,
      Lotto.NUMBER_RANGE_MAX,
      Lotto.NUMBER_COUNT,
    );

    const lotto = new Lotto([...randomNumArr].sort((a, b) => a - b));
    return lotto;
  }

  buyLottos(lottoCount) {
    const lottos = [];
    for (let i = 0; i < lottoCount; i += 1) {
      const lotto = this.buyLotto();
      lottos.push(lotto);
    }
    return lottos;
  }

  getAmountOfLottoByPayment(payment) {
    return payment / Lotto.PRICE;
  }
}

export default LottoService;
