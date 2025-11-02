import { Console, Random } from "@woowacourse/mission-utils";
import InputValidator from "./InputValidator.js";
import Lotto from "./Lotto.js";
import WinningNum from "./WinningNum.js";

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

    while (true) {
      try {
        const winningNumInput = await Console.readLineAsync(
          "당첨 번호를 입력해 주세요.\n"
        );
        const winningNum = new WinningNum(
          winningNumInput.split(",").map(Number)
        );
        break;
      } catch {
        Console.print(error.message);
      }
    }

    while (true) {
      try {
        const bonusNum = await Console.readLineAsync(
          "보너스 번호를 입력해 주세요.\n"
        );
        winningNum.setBonusNum(Number(bonusNum));
        break;
      } catch {
        Console.print(error.message);
      }
    }
  }
}

export default App;