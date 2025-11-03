import { Console, Random } from "@woowacourse/mission-utils";
import Lotto from "./Lotto.js";

class App {
  async run() {
    const amount = await this.readAmount(); 
    const lottoList = this.generateLottos(amount);
    this.printLottos(lottoList);

    const winningNumbers = await this.readWinningNumbers();
    const bonusNumber = await this.readBonusNumber(winningNumbers);

    this.printStatsPlaceholder(); 
  }

  async readAmount() {
    while (true) {
      try {
        const input = await Console.readLineAsync("구입금액을 입력해 주세요.\n");
        const amount = Number(input);

        if (isNaN(amount) || amount <= 0 || amount % 1000 !== 0) {
          throw new Error("[ERROR] 금액은 1000원 단위의 양의 정수여야 합니다.");
        }

        return amount;
      } catch (error) {
        Console.print(error.message);
      }
    }
  }

  generateLottos(amount) {
    const count = amount / 1000;
    const lottos = [];

    for (let i = 0; i < count; i++) {
      const numbers = Random.pickUniqueNumbersInRange(1, 45, 6).sort((a, b) => a - b);
      const lotto = new Lotto(numbers);   
      lottos.push(lotto);
    }

    return lottos;
  }

  printLottos(lottoList) {
    Console.print(`${lottoList.length}개를 구매했습니다.`);
    lottoList.forEach((lotto) => {
      Console.print(`[${lotto.getNumbers().join(", ")}]`);
    });
  }

  async readWinningNumbers() {
    const input = await Console.readLineAsync("당첨 번호를 입력해 주세요.\n");
    return input;
  }

  async readBonusNumber() {
    const input = await Console.readLineAsync("보너스 번호를 입력해 주세요.\n");
    return input;
  }

  printStatsPlaceholder() {
    Console.print("(당첨 통계는 4단계에서 구현됩니다)");
  }
}

export default App;