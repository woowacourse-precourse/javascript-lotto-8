import { Console } from "@woowacourse/mission-utils";

class App {
  async #readPurchaseAmount() {
    while (true) {
      Console.print("구입금액을 입력해 주세요.");
      const raw = await Console.readLineAsync();
      const n = Number(raw?.trim());
      if (!Number.isInteger(n) || n < 1000 || n % 1000 !== 0) {
        Console.print(
          "[ERROR] 구입 금액은 1,000원 단위의 양의 정수여야 합니다."
        );
        continue;
      }
      return n;
    }
  }

  async run() {
    const amount = await this.#readPurchaseAmount();
  }
}

export default App;
