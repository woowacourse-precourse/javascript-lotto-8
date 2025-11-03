import { Console, Random } from "@woowacourse/mission-utils";

class App {
  #lottos;
  #purchaseAmount;

  async run() {
    await this.#readPurchaseAmount();
  }

  async #readPurchaseAmount() {
    try {
      const input = await Console.readLineAsync("구입금액을 입력해 주세요.\n");
      this.#validateAndIssueLottos(input);
    } catch (error) {
      Console.print(error.message);
      await this.#readPurchaseAmount();
    }
  }

  #validateAndIssueLottos(input) {
    const amount = this.#parsePurchaseAmount(input);
    this.#purchaseAmount = amount;
    this.#issueLottos(amount);
  }

  #parsePurchaseAmount(input) {
    const amount = Number(input);
    this.#validateAmount(amount);
    return amount;
  }

  #validateAmount(amount) {
    if (Number.isNaN(amount) || amount <= 0) {
      throw new Error("[ERROR] 구입 금액은 양수여야 합니다.");
    }
    if (amount % 1000 !== 0) {
      throw new Error("[ERROR] 구입 금액은 1,000원 단위여야 합니다.");
    }
  }

  #issueLottos(amount) {
    const lottoCount = amount / 1000;
    this.#lottos = [];
    for (let i = 0; i < lottoCount; i++) {
      const numbers = Random.pickUniqueNumbersInRange(1, 45, 6);
      this.#lottos.push(new Lotto(numbers));
    }
    this.#printLottos();
  }

  #printLottos() {
    Console.print(`\n${this.#lottos.length}개를 구매했습니다.`);
    this.#lottos.forEach(lotto => {
      const numbers = lotto.getNumbers();
      Console.print(`[${numbers.join(", ")}]`);
    });
  }

}

export default App;
