import { Console } from "@woowacourse/mission-utils";
import { catchAmountError } from "./error/catchAmountError.js";
import { catchwinningNumbersError } from "./error/catchwinningNumbersError.js";
import { catchBonusNumberError } from "./error/catchBonusNumberError.js";
import Lotto from "./Lotto.js";

class App {
  async run() {
    try {
      const amount = await Console.readLineAsync("구입금액을 입력해 주세요.");
      const LOTTO_COUNT = amount / 1000;
      catchAmountError(amount);

      Console.print(`${LOTTO_COUNT}개를 구매했습니다.`);
      const LottoNumbers = Lotto.getNumbersSets(LOTTO_COUNT);

      const winningNumbers = await Console.readLineAsync(
        "당첨 번호를 입력해 주세요."
      );
      catchwinningNumbersError(winningNumbers);
      const bonusNumber = await Console.readLineAsync(
        "보너스 번호를 입력해 주세요."
      );
      catchBonusNumberError(bonusNumber);

      const resultCounts = Lotto.getLottoResult(
        LottoNumbers,
        winningNumbers,
        bonusNumber
      );
      Lotto.calRate(resultCounts, amount);
    } catch (error) {
      Console.print(error.message);
    }
  }
}

export default App;
