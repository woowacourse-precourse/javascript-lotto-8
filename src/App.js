import { MissionUtils } from "@woowacourse/mission-utils";
import { GenerateRandomNumbers } from "./RandomNumberGenerator.js";
import Lotto from "./Lotto.js";

class App {
  async run() {
    try {
      const purchaseInput = await MissionUtils.Console.readLineAsync(
        "구입금액을 입력해 주세요.\n"
      );

      if (isNaN(purchaseInput)) throw new Error(`[ERROR] 숫자를 입력해주세요`);

      let lottoCount = purchaseInput / 1000;

      MissionUtils.Console.print(`\n${lottoCount}개를 구매했습니다.`);

      const lottoArray = [];
      for (let i = 0; i < lottoCount; i++) {
        const numbers = GenerateRandomNumbers();
        const lotto = new Lotto(numbers);
        lottoArray.push(lotto);
      }
      for (let lotto of lottoArray) {
        MissionUtils.Console.print(`[${lotto.getNumbers().join(", ")}]`);
      }
      const winningNumbersInput = await MissionUtils.Console.readLineAsync(
        "\n당첨 번호를 입력해 주세요.\n"
      );
      const winningNumbers = winningNumbersInput
        .split(",")
        .map((winningNumber) => Number(winningNumber));
      MissionUtils.Console.print(winningNumbers.join(","));

      const bonusNumberInput = await MissionUtils.Console.readLineAsync(
        "\n보너스 번호를 입력해 주세요.\n"
      );
      MissionUtils.Console.print(bonusNumberInput);
    } catch (error) {
      MissionUtils.Console.print(`ERROR : ${error.message}`);
    }
  }
}

export default App;
