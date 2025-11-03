import { Console, Random } from "@woowacourse/mission-utils";
import PurchaseValidator from "./PurchaseValidator.js";
import Lotto from "./Lotto.js";
import WinningNumberValidator from "./WinningNumberValidator.js";

class App {
  constructor() {
    this.lottos = []; // 발행된 로또들을 저장할 배열
    this.winningNumbers = [];
  }

  async run() {
    const purchaseAmount = await this.#askPurchaseAmount();
    this.#publishLottos(purchaseAmount); // 🚀 발행 호출 추가

    //확인용
    Console.print(`\n${this.lottos.length}개를 구매했습니다.`);
    this.lottos.forEach((lotto) => {
      Console.print(`[${lotto.getSortedNumbers().join(", ")}]`);
    });

    //당첨 번호 입력하기
    this.winningNumbers = await this.#askWinningNumbers();
    Console.print(`당첨 번호: [${this.winningNumbers.join(", ")}]`);
  }

  async #askPurchaseAmount() {
    while (true) {
      try {
        const input =
          await Console.readLineAsync("구입금액을 입력해 주세요.\n");
        return PurchaseValidator.validate(input); // 성공 시 return → while 종료
      } catch (error) {
        Console.print(error.message); // [ERROR] 출력 후 다시 입력
      }
    }
  }

  async #askWinningNumbers() {
    while (true) {
      try {
        const input =
          await Console.readLineAsync("당첨 번호를 입력해 주세요.\n");
        return WinningNumberValidator.validate(input);
      } catch (error) {
        Console.print(error.message);
      }
    }
  }

  #publishLottos(purchaseAmount) {
    const count = purchaseAmount / 1000;
    for (let i = 0; i < count; i++) {
      const numbers = Random.pickUniqueNumbersInRange(1, 45, 6);
      const lotto = new Lotto(numbers);
      this.lottos.push(lotto);
    }
  }
}

export default App;
