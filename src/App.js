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

      const bonusNumberInput = await MissionUtils.Console.readLineAsync(
        "\n보너스 번호를 입력해 주세요.\n"
      );

      let winningAmout = 0;
      for (let lotto of lottoArray) {
        let correctNumber = 0;
        const numbers = lotto.getNumbers();
        for (let i = 0; i < winningNumbers.length; i++) {
          if (numbers.includes(winningNumbers[i])) correctNumber += 1;
        }
        if (correctNumber === 6) winningAmout += 2000000000;
        else if (correctNumber === 5 && numbers.includes(bonusNumberInput))
          winningAmout += 30000000;
        else if (correctNumber === 5) winningAmout += 1500000;
        else if (correctNumber === 4) winningAmout += 50000;
        else if (correctNumber === 3) winningAmout += 5000;
      }

      const returnRate = (winningAmout / (lottoCount * 1000)) * 100;
      MissionUtils.Console.print("\n당첨 통계");
      MissionUtils.Console.print("---");
      MissionUtils.Console.print(winningAmout);
      MissionUtils.Console.print(`총 수익률은 ${returnRate}%입니다.`);
    } catch (error) {
      MissionUtils.Console.print(`ERROR : ${error.message}`);
    }
  }
}

export default App;
