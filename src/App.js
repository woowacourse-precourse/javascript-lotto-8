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

    const winningNumbers = await this.#readWinningNumbers();
    const bonusNumber = await this.#readBonusNumber(winningNumbers);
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

  async #readWinningNumbers() {
    Console.print("");
    while (true) {
      const input = await Console.readLineAsync("당첨 번호를 입력해 주세요.");
      try {
        return this.#parseWinningNumbers(input);
      } catch (error) {
        Console.print(error.message);
      }
    }
  }

  #parseWinningNumbers(input) {
    const raw = (input ?? "").trim();
    const parts = raw.split(",").map((v) => v.trim());
    if (parts.length !== 6) {
      throw new Error("[ERROR] 당첨 번호는 6개여야 합니다.");
    }
    const numbers = parts.map((v) => Number(v));
    if (
      !numbers.every(
        (n) => Number.isInteger(n) && n >= LOTTO_MIN && n <= LOTTO_MAX
      )
    ) {
      throw new Error("[ERROR] 로또 번호는 1부터 45 사이의 숫자여야 합니다.");
    }
    const unique = new Set(numbers);
    if (unique.size !== 6) {
      throw new Error("[ERROR] 당첨 번호는 서로 다른 숫자여야 합니다.");
    }
    return numbers;
  }

  async #readBonusNumber(winningNumbers) {
    Console.print("");
    while (true) {
      const input = await Console.readLineAsync("보너스 번호를 입력해 주세요.");
      try {
        return this.#parseBonusNumber(input, winningNumbers);
      } catch (error) {
        Console.print(error.message);
      }
    }
  }

  #parseBonusNumber(input, winningNumbers) {
    const raw = (input ?? "").trim();
    if (!/^\d+$/.test(raw)) {
      throw new Error("[ERROR] 보너스 번호는 숫자여야 합니다.");
    }
    const bonus = Number(raw);
    if (bonus < LOTTO_MIN || bonus > LOTTO_MAX) {
      throw new Error("[ERROR] 로또 번호는 1부터 45 사이의 숫자여야 합니다.");
    }
    if (winningNumbers.includes(bonus)) {
      throw new Error("[ERROR] 보너스 번호는 당첨 번호와 중복될 수 없습니다.");
    }
    return bonus;
  }
}

export default App;
