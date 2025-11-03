import { Console, Random } from "@woowacourse/mission-utils";
import InputValidator from "./InputValidator.js";
import Lotto from "./Lotto.js";
import WinningNum from "./WinningNum.js";
import LottoResult from "./LottoResult.js";
import {
  LOTTO_PRICE,
  MIN_LOTTO_NUMBER,
  MAX_LOTTO_NUMBER,
  LOTTO_NUMBER_COUNT,
  WINNING_MESSAGE,
} from "./constants.js";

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

    let lottos = [];
    Console.print(`\n${cnt}개를 구매했습니다.`);
    for (let i = 0; i < cnt; i++) {
      let numbers = Random.pickUniqueNumbersInRange(
        MIN_LOTTO_NUMBER,
        MAX_LOTTO_NUMBER,
        LOTTO_NUMBER_COUNT
      );
      numbers.sort((a, b) => a - b);
      let lotto = new Lotto(numbers);
      lottos.push(lotto);
      Console.print(lotto.print());
    }

    let winningNum;
    while (true) {
      try {
        const winningNumInput = await Console.readLineAsync(
          "\n당첨 번호를 입력해 주세요.\n"
        );
        winningNum = new WinningNum(winningNumInput.split(",").map(Number));
        Console.print("");
        break;
      } catch (error) {
        Console.print(error.message);
      }
    }

    while (true) {
      try {
        const bonusNum = await Console.readLineAsync(
          "보너스 번호를 입력해 주세요.\n"
        );
        winningNum.setBonusNum(Number(bonusNum));
        Console.print("");
        break;
      } catch (error) {
        Console.print(error.message);
      }
    }
    Console.print("당첨 통계\n---");

    const result = new LottoResult(lottos, winningNum);
    const winningCnt = result.getWinningCnt();
    const totalPrice = result.getTotalPrice();

    winningCnt.forEach((count, index) => {
      Console.print(`${WINNING_MESSAGE[index]}${count}개`);
    });

    const rate = (totalPrice / (cnt * LOTTO_PRICE)) * 100;
    Console.print(`총 수익률은 ${rate.toFixed(1)}%입니다.`);
  }
}

export default App;
