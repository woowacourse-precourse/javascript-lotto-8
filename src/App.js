import { MissionUtils } from "@woowacourse/mission-utils";
import { GenerateRandomNumbers } from "./RandomNumberGenerator.js";

class App {
  async run() {
    try {
      const purchaseInput = await MissionUtils.Console.readLineAsync(
        "구입금액을 입력해 주세요.\n"
      );

      if (isNaN(purchaseInput)) throw new Error(`[ERROR] 숫자를 입력해주세요`);

      let lottoCount = purchaseInput / 1000;
      let randomNumbers = GenerateRandomNumbers();

      MissionUtils.Console.print(`\n${lottoCount}개를 구매했습니다.`);
      MissionUtils.Console.print(randomNumbers);
    } catch (error) {
      MissionUtils.Console.print(`ERROR : ${error.message}`);
    }
  }
}

export default App;
