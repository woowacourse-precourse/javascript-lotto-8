import { Console, Random } from "@woowacourse/mission-utils";
import InputValidator from "./InputValidator.js";
import Lotto from "./Lotto.js";
import WinningNum from "./WinningNum.js";
import LottoResult from "./LottoResult.js";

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
      let numbers = Random.pickUniqueNumbersInRange(1, 45, 6);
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
    const winningPriceS = [
      "5,000",
      "50,000",
      "1,500,000",
      "30,000,000",
      "2,000,000,000",
    ];

    for (let i = 0; i < 5; i++) {
      if (i === 0)
        Console.print(`3개 일치 (${winningPriceS[i]}원) - ${winningCnt[i]}개`);
      if (i === 1)
        Console.print(`4개 일치 (${winningPriceS[i]}원) - ${winningCnt[i]}개`);
      if (i === 2)
        Console.print(`5개 일치 (${winningPriceS[i]}원) - ${winningCnt[i]}개`);
      if (i === 3)
        Console.print(
          `5개 일치, 보너스 볼 일치 (${winningPriceS[i]}원) - ${winningCnt[i]}개`
        );
      if (i === 4)
        Console.print(`6개 일치 (${winningPriceS[i]}원) - ${winningCnt[i]}개`);
    }
    const rate = (totalPrice / (cnt * 1000)) * 100;
    Console.print(`총 수익률은 ${rate.toFixed(1)}%입니다.`);
  }
}

export default App;
