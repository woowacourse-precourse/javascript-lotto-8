import { Console, Random } from "@woowacourse/mission-utils";
import InputValidator from "./InputValidator.js";

class App {
  async run() {
    let cnt;
    while (true) {
      try {
        const s = await Console.readLineAsync("구입금액을 입력해 주세요.\n");
        cnt = new InputValidator(s).getCount;
        break;
      } catch (error) {
        Console.print(error.message);
      }
    }
  }

}

export default App;
