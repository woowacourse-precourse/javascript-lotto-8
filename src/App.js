import { MissionUtils } from "@woowacourse/mission-utils";

class App {
  async run() {
    try {
      const purchaseInput = await MissionUtils.Console.readLineAsync(
        "구입금액을 입력해 주세요.\n"
      );

      if (isNaN(purchaseInput)) throw new Error(`[ERROR] 숫자를 입력해주세요`);

      MissionUtils.Console.print(purchaseInput);
    } catch (error) {
      MissionUtils.Console.print(`ERROR : ${error.message}`);
    }
  }
}

export default App;
