import { Console, Random } from "@woowacourse/mission-utils";
import Lotto from "./Lotto.js";
const LOTTO_PRICE = 1000;
class App {
  async run() {
    const payAmount = await this.readPayAmount();
    const numberOfLottos = this.calculateNumberOfLottos(payAmount);
    const lottos = this.generateLottos(numberOfLottos);
  }
  async readPayAmount() {
    const userInput = await Console.readLineAsync(
      "구입금액을 입력해 주세요.\n"
    );
    return this.validatePayAmount(userInput);
  }

  validatePayAmount(userInput) {
    const payAmount = Number(userInput);
    if (isNaN(payAmount) || payAmount <= 0) {
      throw new Error("[ERROR] 유효한 금액을 입력해 주세요.");
    }
    if (payAmount % LOTTO_PRICE !== 0) {
      throw new Error(
        `[ERROR] 구입 금액은 ${LOTTO_PRICE}원으로 나눠떨어지게 입력해 주세요.`
      );
    }
    return payAmount;
  }

  calculateNumberOfLottos(payAmount) {
    return payAmount / LOTTO_PRICE;
  }

  generateLottos(count) {
    Console.print(`\n${count}개를 구매했습니다.`);
    const lottos = [];
    for (let i = 0; i < count; i++) {
      const numbers = Random.pickUniqueNumbersInRange(1, 45, 6);
      const lotto = new Lotto(numbers);
      lottos.push(lotto);
      Console.print(lotto.toString());
    }
    return lottos;
  }
}

export default App;
