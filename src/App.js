import Lotto from "./Lotto.js";
import { MissionUtils } from "@woowacourse/mission-utils";

class App {
  async run() {
    let purchaseAmount;
    while (true) {
      const INPUT = await MissionUtils.Console.readLineAsync(
        "구입금액을 입력해 주세요."
      );
      const AMOUNT = Number(INPUT);

      if (isNaN(AMOUNT) || AMOUNT % 1000 !== 0) {
        MissionUtils.Console.print(
          "[ERROR] : 금액을 정확히 입력해야 합니다. 다시 입력해주세요."
        );
        continue;
      }

      purchaseAmount = AMOUNT;
      break;
    }

    const LOTTO_COUNT = purchaseAmount / 1000;
    MissionUtils.Console.print(`${LOTTO_COUNT}개를 구매했습니다.`);

    const ISSUED_LOTTOS = Lotto.createLottoNumber(LOTTO_COUNT);

    let correctLottoNumber;
    while (true) {
      const LOTTO_INPUT = await MissionUtils.Console.readLineAsync(
        "당첨 번호를 입력해 주세요. (예: 1,2,3,4,5,6)"
      );
      const LOTTO_NUMBERS = LOTTO_INPUT.split(",").map(Number);
    
      if (LOTTO_NUMBERS.length !== 6) {
        MissionUtils.Console.print("[ERROR] : 로또 번호는 6개여야 합니다. 다시 입력해주세요.");
        continue; 
      }
    
      if (new Set(LOTTO_NUMBERS).size !== 6) {
        MissionUtils.Console.print("[ERROR] : 중복된 번호는 없어야 합니다. 다시 입력해주세요.");
        continue; 
      }
    
      correctLottoNumber = LOTTO_NUMBERS;
      break;
    }

    const lotto = new Lotto(correctLottoNumber);

    let bonusNumber;
    while (true) {
      const BONUS_INPUT = await MissionUtils.Console.readLineAsync(
        "보너스 번호를 입력해 주세요."
      );
      const CHECK_BONUS_NUMBER = Number(BONUS_INPUT);

      if (isNaN(CHECK_BONUS_NUMBER)) {
        MissionUtils.Console.print(
          "[ERROR] : 보너스 번호를 정확히 입력해주세요."
        );
        continue;
      }

      bonusNumber = CHECK_BONUS_NUMBER;
      break;
    }

    const COMPARE_RESULT = lotto.checkLottoResult(ISSUED_LOTTOS, bonusNumber);
    lotto.printResult(COMPARE_RESULT, purchaseAmount);
  }
}

export default App;
