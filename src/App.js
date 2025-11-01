import Lotto from "./Lotto.js";
import { MissionUtils } from "@woowacourse/mission-utils";

class App {
  async run() {
    let PURCHASE_AMOUNT;
    while (true) {
      const input = await MissionUtils.Console.readLineAsync(
        "구입금액을 입력해 주세요."
      );
      const amount = Number(input);

      if (isNaN(amount) || amount % 1000 !== 0) {
        MissionUtils.Console.print(
          "[ERROR] : 금액을 정확히 입력해야 합니다. 다시 입력해주세요."
        );
        continue;
      }

      PURCHASE_AMOUNT = amount;
      break;
    }

    const LOTTO_COUNT = PURCHASE_AMOUNT / 1000;
    MissionUtils.Console.print(`${LOTTO_COUNT}개를 구매했습니다.`);

    const ISSUED_LOTTOS = Lotto.createLottoNumber(LOTTO_COUNT);

    let CORRECT_NUMBER;
    while (true) {
      const input = await MissionUtils.Console.readLineAsync(
        "당첨 번호를 입력해 주세요. (예: 1,2,3,4,5,6)"
      );
      const numbers = input.split(",").map(Number);
    
      if (numbers.length !== 6) {
        MissionUtils.Console.print("[ERROR] : 로또 번호는 6개여야 합니다. 다시 입력해주세요.");
        continue; 
      }
    
      if (new Set(numbers).size !== 6) {
        MissionUtils.Console.print("[ERROR] : 중복된 번호는 없어야 합니다. 다시 입력해주세요.");
        continue; 
      }
    
      CORRECT_NUMBER = numbers;
      break;
    }

    const lotto = new Lotto(CORRECT_NUMBER);

    let BONUS_NUMBER;
    while (true) {
      const input = await MissionUtils.Console.readLineAsync(
        "보너스 번호를 입력해 주세요."
      );
      const number = Number(input);

      if (isNaN(number)) {
        MissionUtils.Console.print(
          "[ERROR] : 보너스 번호를 정확히 입력해주세요."
        );
        continue;
      }

      BONUS_NUMBER = number;
      break;
    }

    const COMPARE_RESULT = lotto.checkLottoResult(ISSUED_LOTTOS, BONUS_NUMBER);
    lotto.printResult(COMPARE_RESULT, PURCHASE_AMOUNT);
  }
}

export default App;
