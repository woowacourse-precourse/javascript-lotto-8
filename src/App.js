import { MissionUtils } from "@woowacourse/mission-utils";
import { GenerateRandomNumbers } from "./RandomNumberGenerator.js";
import Lotto from "./Lotto.js";
import { RANK_MONEY } from "./constants.js";
import InputView from "./InputView.js";
import LottoController from "./LottoController.js";
import OutputView from "./OutputView.js";

class App {
  async run() {
    try {
      const purchaseInput = await InputView.readPurchaseInput();
      const lottoCount = LottoController.calculateLottoCount(purchaseInput);
      OutputView.printLottoCount(lottoCount);

      const lottoArray = [];
      for (let i = 0; i < lottoCount; i++) {
        const numbers = GenerateRandomNumbers();
        const lotto = new Lotto(numbers);
        lottoArray.push(lotto);
      }
      for (let lotto of lottoArray) {
        MissionUtils.Console.print(`[${lotto.getNumbers().join(", ")}]`);
      }
      const winningNumbersInput = await InputView.readWinningNumbersInput();

      const winningNumbers = winningNumbersInput
        .split(",")
        .map((winningNumber) => Number(winningNumber));

      const bonusNumberInput = await InputView.readBonusNumberInput();

      let winningAmount = 0;
      const counts = { FIRST: 0, SECOND: 0, THIRD: 0, FOURTH: 0, FIFTH: 0 };
      for (let lotto of lottoArray) {
        const numbers = lotto.getNumbers();
        let correctNumber = 0;
        for (let i = 0; i < winningNumbers.length; i++) {
          if (numbers.includes(winningNumbers[i])) correctNumber += 1;
        }

        let rank = null;
        if (correctNumber === 6) rank = "FIRST";
        else if (correctNumber === 5 && numbers.includes(bonusNumberInput))
          rank = "SECOND";
        else if (correctNumber === 5) rank = "THIRD";
        else if (correctNumber === 4) rank = "FOURTH";
        else if (correctNumber === 3) rank = "FIFTH";

        if (rank) {
          counts[rank] += 1;
          winningAmount += RANK_MONEY[rank];
        }
      }

      const returnRate = (winningAmount / (lottoCount * 1000)) * 100;
      MissionUtils.Console.print("\n당첨 통계");
      MissionUtils.Console.print("---");
      MissionUtils.Console.print(`3개 일치 (5,000원) - ${counts["FIFTH"]}`);
      MissionUtils.Console.print(`4개 일치 (50,000원) - ${counts["FOURTH"]}`);
      MissionUtils.Console.print(`5개 일치 (1,500,000원) - ${counts["THIRD"]}`);
      MissionUtils.Console.print(
        `5개 일치, 보너스 볼 일치 (30,000,000원) - ${counts["SECOND"]}`
      );
      MissionUtils.Console.print(
        `6개 일치 (2,000,000,000원) - ${counts["FIRST"]}`
      );

      MissionUtils.Console.print(`총 수익률은 ${returnRate}%입니다.`);
    } catch (error) {
      MissionUtils.Console.print(`ERROR : ${error.message}`);
    }
  }
}

export default App;
