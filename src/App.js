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
    MissionUtils.Console.print(`${LOTTO_COUNT}개를 구매했습니다.`);
    const ISSUED_LOTTOS = Lotto.createLottoNumber(LOTTO_COUNT);

    console.log(`${LOTTO_COUNT}개를 구매했습니다.`, ...ISSUED_LOTTOS);

    const INPUT_CORRECT_NUMBER = await MissionUtils.Console.readLineAsync(
      "당첨 번호를 입력해 주세요."
    );
    const CORRECT_NUMBER = INPUT_CORRECT_NUMBER.split(",");
    CORRECT_NUMBER.forEach((value, i) => {
      CORRECT_NUMBER[i] = Number(value);
    })
    const lotto = new Lotto(CORRECT_NUMBER);

    const INPUT_BONUS_NUMBER = await MissionUtils.Console.readLineAsync(
      "보너스 번호를 입력해 주세요."
    );
    if (Number(INPUT_BONUS_NUMBER) == isNaN) {
      throw new Error("[ERROR] : 보너스 번호를 정확히 입력해야 합니다.");
    }
    const BONUS_NUMBER = Number(INPUT_BONUS_NUMBER);

    const COMPARE_RESULT = lotto.checkLottoResult(ISSUED_LOTTOS, BONUS_NUMBER);
    

  }
}

export default App;
