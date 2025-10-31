import { MissionUtils } from "@woowacourse/mission-utils";
import Lotto from "./Lotto.js";

class LottoCreator {
  createLotto() {
    const randomNumbers = MissionUtils.Random.pickUniqueNumbersInRange(1, 10, 6);
    const lotto = new Lotto(randomNumbers);
    return lotto;
  }
}

export default LottoCreator;
