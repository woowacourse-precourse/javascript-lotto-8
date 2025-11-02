import { Console } from "@woowacourse/mission-utils";
import { catchAmountError } from "./catchAmountError.js";
import { getLottoNumbers } from "./lotto/getLottoNumbers.js";
import { getLottoSet } from "./lotto/getLottoSet.js";

class App {
  async run() {
    const amount = await Console.readLineAsync("구입금액을 입력해 주세요.");
    const LOTTO_COUNT = amount / 1000;
    catchAmountError(amount);

    Console.print(`${LOTTO_COUNT}개를 구매했습니다.`);
    const LottoNumbers = getLottoSet(LOTTO_COUNT);
  }
}

export default App;
