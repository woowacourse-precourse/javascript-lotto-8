import { MissionUtils } from "@woowacourse/mission-utils";
import { RANK_MONEY } from "./constants.js";
import InputView from "./InputView.js";
import OutputView from "./OutputView.js";
import LottoController from "./LottoController.js";
import { winningResult } from "./Rank.js";

class App {
  async run() {
    try {
      const purchaseInput = await InputView.readPurchaseInput();
      const lottoCount = LottoController.calculateLottoCount(purchaseInput);
      OutputView.printLottoCount(lottoCount);

      const lottoArray = LottoController.generateLottos(lottoCount);
      OutputView.printLottoInfo(lottoArray);

      const winningNumbers = await InputView.readWinningNumbersInput();

      const bonusNumber = await InputView.readBonusNumberInput(winningNumbers);

      const { counts, winningAmount } = winningResult(
        lottoArray,
        winningNumbers,
        bonusNumber
      );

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
