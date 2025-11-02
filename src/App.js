import { Console } from "@woowacourse/mission-utils";

const LOTTO_PRICE = 1000;
class App {
  async run() {
    const purchaseAmount = await this.#readPurchaseAmount();
  }

  async #readPurchaseAmount() {
    while (true) {
      const input = await Console.readLineAsync("구입금액을 입력해 주세요.");
      try {
        return this.#parsePurchaseAmount(input);
      } catch (error) {
        Console.print(error.message);
      }
    }
  }

  #parsePurchaseAmount(input) {
    const raw = (input ?? "").trim();
    if (!/^\d+$/.test(raw)) {
      throw new Error("[ERROR] 구입 금액은 숫자여야 합니다.");
    }
    const amount = Number(raw);
    if (amount < LOTTO_PRICE) {
      throw new Error("[ERROR] 구입 금액은 1,000원 이상이어야 합니다.");
    }
    if (amount % LOTTO_PRICE !== 0) {
      throw new Error("[ERROR] 구입 금액은 1,000원 단위여야 합니다.");
    }
    return amount;
  }
}

export default App;
