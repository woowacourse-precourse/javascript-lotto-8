import { Console } from "@woowacourse/mission-utils";

class App {
  #lottos;
  
  async run() {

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

  #printLottos() {
    Console.print(`\n${this.#lottos.length}개를 구매했습니다.`);
    this.#lottos.forEach(lotto => {
      const numbers = lotto.getNumbers();
      Console.print(`[${numbers.join(", ")}]`);
    });
  }

}

export default App;
