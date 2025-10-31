import { Console, Random } from "@woowacourse/mission-utils";
import InputValidator from "./InputValidator.js";
import Lotto from "./Lotto.js";

class App {
  async run() {
    let cnt;
    while (true) {
      try {
        const s = await Console.readLineAsync("구입금액을 입력해 주세요.\n");
        cnt = new InputValidator(s).getCount();
        break;
      } catch (error) {
        Console.print(error.message);
      }
    }
    Console.print(`\n${cnt}개를 구매했습니다.`);
    for (let i = 0; i < cnt; i++) {
      let numbers = Random.pickUniqueNumbersInRange(1, 45, 6);
      numbers.sort((a, b) => a - b);
      let lotto = new Lotto(numbers);
      Console.print(lotto.print());
    }
  }
}

export default App;
