import Lotto from "./Lotto.js";
import { MissionUtils } from "@woowacourse/mission-utils";

class App {
  async run() {
    const PURCHASE_AMOUNT = await this.getPurchaseAmount();
    const LOTTO_COUNT = PURCHASE_AMOUNT / 1000;
    MissionUtils.Console.print(`${LOTTO_COUNT}개를 구매했습니다.`);

    const ISSUED_LOTTOS = Lotto.createLottoNumber(LOTTO_COUNT);

    const CORRECT_LOTTO_NUMBER = await this.getCorrectLottoNumber();
    const lotto = new Lotto(CORRECT_LOTTO_NUMBER);

    const BONUS_NUMBER = await this.getBonusNumber();

    const COMPARE_RESULT = lotto.checkLottoResult(ISSUED_LOTTOS, BONUS_NUMBER);
    lotto.printResult(COMPARE_RESULT, PURCHASE_AMOUNT);
  }

  async getPurchaseAmount() {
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

      return amount;
    }
  }

  async getCorrectLottoNumber() {
    while (true) {
      const input = await MissionUtils.Console.readLineAsync(
        "당첨 번호를 입력해 주세요. (예: 1,2,3,4,5,6)"
      );
      const numbers = input.split(",").map(Number);

      if (numbers.length !== 6) {
        MissionUtils.Console.print(
          "[ERROR] : 로또 번호는 6개여야 합니다. 다시 입력해주세요."
        );
        continue;
      }

      if (new Set(numbers).size !== 6) {
        MissionUtils.Console.print(
          "[ERROR] : 중복된 번호는 없어야 합니다. 다시 입력해주세요."
        );
        continue;
      }

      return numbers;
    }
  }

  async getBonusNumber() {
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

      return number;
    }
  }
}

export default App;
