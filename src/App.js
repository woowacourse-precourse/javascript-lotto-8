import { Console } from "@woowacourse/mission-utils";

class App {
  async run() {
    try {
      const purchaseAmount = await this.readPurchaseAmount();
    } catch (error) {
      Console.print(error.message);
    }
  }

  async readPurchaseAmount() {
    const input = await Console.readLineAsync("구입금액을 입력해 주세요\n");
    const amount = this.parsePurchaseAmount(input);
    this.validatePurchaseAmount(amount);
    return amount;
  }

  parsePurchaseAmount(input) {
    const amount = Number(input);
    if (isNaN(amount)) {
      throw new Error("[ERROR] 구입 금액은 숫자여야 합니다.");
    }
    return amount;
  }

  validatePurchaseAmount(amount) {
    if (amount < 1000) {
      throw new Error("[ERROR] 구입 금액은 1,000원 이상이어야 합니다.");
    }
    if (amount % 1000 !== 0) {
      throw new Error("[ERROR] 구입 금액은 1,000원 단위여야 합니다.");
    }
  }
}

export default App;
