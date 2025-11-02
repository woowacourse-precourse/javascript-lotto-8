import { Console } from "@woowacourse/mission-utils";
import { catchAmountError } from "./error/catchAmountError.js";
import { getLottoSet } from "./lotto/getLottoSet.js";
import { catchwinningNumbersError } from "./error/catchwinningNumbersError.js";
import { catchBonusNumberError } from "./error/catchBonusNumberError.js";

class App {
  async run() {
    const amount = await Console.readLineAsync("구입금액을 입력해 주세요.");
    const LOTTO_COUNT = amount / 1000;
    catchAmountError(amount);

    Console.print(`${LOTTO_COUNT}개를 구매했습니다.`);
    const LottoNumbers = getLottoSet(LOTTO_COUNT);

    const winningNumbers = await Console.readLineAsync(
      "당첨 번호를 입력해 주세요."
    );
    catchwinningNumbersError(winningNumbers);
    const bonusNumber = await Console.readLineAsync(
      "보너스 번호를 입력해 주세요."
    );
    catchBonusNumberError(bonusNumber);
  }
}

export default App;
