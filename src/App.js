import { MissionUtils } from "@woowacourse/mission-utils";

class App {
  async run() {
    try {
      const purchaseInput = await MissionUtils.Console.readLineAsync(
        "구입금액을 입력해 주세요.\n"
      );

      MissionUtils.Console.print(purchaseInput);
    } catch (error) {
      MissionUtils.Console.print(error.message);
    }
  }
}

export default App;
