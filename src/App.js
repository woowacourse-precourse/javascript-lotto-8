import { Console } from "@woowacourse/mission-utils";
import PurchaseValidator from ".PurchaseValidator.js";

class App {
  async run() {
    const purchaseAmount = await this.#askPurchaseAmount();
    Console.print(`구입 금액: ${purchaseAmount}원`);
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
}

export default App;
