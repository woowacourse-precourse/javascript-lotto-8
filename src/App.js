import Lotto from "./Lotto.js";
import { MissionUtils } from "@woowacourse/mission-utils";

class App {
  async run() {
    const PURCHASE_AMOUNT = await MissionUtils.Console.readLineAsync(
      "구입금액을 입력해 주세요."
    );
    if (PURCHASE_AMOUNT % 1000 != 0) {
      throw new Error("[ERROR] : 금액을 정확히 입력해야 합니다.");
    }

    const LOTTO_COUNT = PURCHASE_AMOUNT / 1000;
    const ISSUED_LOTTOS = Lotto.createLottoNumber(LOTTO_COUNT);

    console.log(ISSUED_LOTTOS);
  }
}

export default App;
