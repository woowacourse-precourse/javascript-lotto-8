import { Console, Random } from "@woowacourse/mission-utils";

const LOTTO_PRICE = 1000;
const LOTTO_MIN = 1;
const LOTTO_MAX = 45;
class App {
  async run() {
    const purchaseAmount = await this.#readPurchaseAmount();
    const ticketCount = purchaseAmount / LOTTO_PRICE;

    const tickets = this.#publishLottos(ticketCount);
    this.#printTickets(tickets);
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

  #publishLottos(count) {
    const tickets = [];
    for (let i = 0; i < count; i += 1) {
      const numbers = Random.pickUniqueNumbersInRange(LOTTO_MIN, LOTTO_MAX, 6);
      const sorted = [...numbers].sort((a, b) => a - b);
      new Lotto(sorted);
      tickets.push(sorted);
    }
    return tickets;
  }

  #printTickets(tickets) {
    Console.print(`${tickets.length}개를 구매했습니다.`);
    for (const ticket of tickets) {
      Console.print(`[${ticket.join(", ")}]`);
    }
  }
}

export default App;
