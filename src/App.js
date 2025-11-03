import { Console, Random } from "@woowacourse/mission-utils";
import Lotto from "./Lotto.js";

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

  #issueTickets(count) {
    const tickets = [];
    for (let i = 0; i < count; i++) {
      const nums = Random.pickUniqueNumbersInRange(1, 45, 6).sort(
        (a, b) => a - b
      );
      tickets.push(new Lotto(nums));
    }
    return tickets;
  }

  #printPurchase(tickets) {
    Console.print(`${tickets.length}개를 구매했습니다.`);
    for (const t of tickets) {
      Console.print(`[${t.getNumbers().join(", ")}]`);
    }
  }

  async run() {
    const amount = await this.#readPurchaseAmount();
    const tickets = this.#issueTickets(amount / 1000);
    this.#printPurchase(tickets);
  }
}

export default App;
