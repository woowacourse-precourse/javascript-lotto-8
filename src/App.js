import { InputManager } from "./InputManager.js";
import { LottoManager } from "./LottoManager.js";
import { OutputManager } from "./OutputManager.js";
import { Validator } from "./Validator.js";

class App {
  async run() {
    try {
      const purchaseAmount = await InputManager.readInputNumber(
        `구입금액을 입력해 주세요.\n`
      );
      const lottoManager = new LottoManager(purchaseAmount);
      const winningNumbers = await InputManager.readInputNumberWithComma(
        `\n당첨 번호를 입력해 주세요.\n`
      );
      const bonusNumber = await InputManager.readInputNumber(
        `\n보너스 번호를 입력해 주세요.\n`
      );
      Validator.validateWinningAndBonusNumbers(winningNumbers, bonusNumber);
      lottoManager.calculateWinningStatistics(winningNumbers, bonusNumber);
    } catch (error) {
      OutputManager.print(`${error.message}`);
    }
  }
}

export default App;
