import { Console, Random } from "@woowacourse/mission-utils";
import Lotto from "./Lotto.js";

const LOTTO_PRICE = 1000;
const LOTTO_MIN = 1;
const LOTTO_MAX = 45;

const PRIZE_TABLE = {
  three: { match: 3, money: 5000, label: "3개 일치 (5,000원) - " },
  four: { match: 4, money: 50000, label: "4개 일치 (50,000원) - " },
  five: { match: 5, money: 1500000, label: "5개 일치 (1,500,000원) - " },
  fiveBonus: {
    match: 5,
    money: 30000000,
    label: "5개 일치, 보너스 볼 일치 (30,000,000원) - ",
  },
  six: { match: 6, money: 2000000000, label: "6개 일치 (2,000,000,000원) - " },
};
class App {
  async run() {
    const purchaseAmount = await this.#readPurchaseAmount();
    const ticketCount = purchaseAmount / LOTTO_PRICE;
    Console.print("");

    const tickets = this.#publishLottos(ticketCount);
    this.#printTickets(tickets);

    const winningNumbers = await this.#readWinningNumbers();
    const bonusNumber = await this.#readBonusNumber(winningNumbers);

    const stats = this.#calculateStats(tickets, winningNumbers, bonusNumber);
    this.#printStats(stats, purchaseAmount);
  }

  async #readPurchaseAmount() {
    while (true) {
      const input = await Console.readLineAsync("구입금액을 입력해 주세요.\n");
      try {
        return this.#parsePurchaseAmount(input);
      } catch (error) {
        Console.print(error.message);
      }
    }
  }

  #parsePurchaseAmount(input) {
    const trimmedInput = (input ?? "").trim();
    if (!/^\d+$/.test(trimmedInput)) {
      throw new Error("[ERROR] 구입 금액은 숫자여야 합니다.");
    }
    const amount = Number(trimmedInput);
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
      const sorted = [...numbers].sort((first, second) => first - second);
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
      const input = await Console.readLineAsync("당첨 번호를 입력해 주세요.\n");
      try {
        return this.#parseWinningNumbers(input);
      } catch (error) {
        Console.print(error.message);
      }
    }
  }

  #parseWinningNumbers(input) {
    const trimmedInput = (input ?? "").trim();
    const parts = trimmedInput.split(",").map((value) => value.trim());
    if (parts.length !== 6) {
      throw new Error("[ERROR] 당첨 번호는 6개여야 합니다.");
    }

    const numbers = parts.map((numberString) =>
      this.#parseNumber(numberString)
    );
    this.#validateLottoNumbers(numbers);

    const unique = new Set(numbers);
    if (unique.size !== 6) {
      throw new Error("[ERROR] 당첨 번호는 서로 다른 숫자여야 합니다.");
    }
    return numbers;
  }

  #parseNumber(input) {
    if (!/^\d+$/.test(input)) {
      throw new Error("[ERROR] 로또 번호는 1부터 45 사이의 숫자여야 합니다.");
    }
    return Number(input);
  }

  #validateLottoNumbers(numbers) {
    if (
      !numbers.every(
        (number) =>
          Number.isInteger(number) && number >= LOTTO_MIN && number <= LOTTO_MAX
      )
    ) {
      throw new Error("[ERROR] 로또 번호는 1부터 45 사이의 숫자여야 합니다.");
    }
  }

  async #readBonusNumber(winningNumbers) {
    Console.print("");
    while (true) {
      const input = await Console.readLineAsync(
        "보너스 번호를 입력해 주세요.\n"
      );
      try {
        return this.#parseBonusNumber(input, winningNumbers);
      } catch (error) {
        Console.print(error.message);
      }
    }
  }

  #parseBonusNumber(input, winningNumbers) {
    const trimmedInput = (input ?? "").trim();
    const bonus = this.#parseNumber(trimmedInput);
    this.#validateLottoNumbers([bonus]);

    if (winningNumbers.includes(bonus)) {
      throw new Error("[ERROR] 보너스 번호는 당첨 번호와 중복될 수 없습니다.");
    }
    return bonus;
  }

  #calculateStats(tickets, winningNumbers, bonusNumber) {
    const stats = {
      three: 0,
      four: 0,
      five: 0,
      fiveBonus: 0,
      six: 0,
    };

    for (const ticket of tickets) {
      const matchCount = this.#countMatch(ticket, winningNumbers);
      const hasBonus = ticket.includes(bonusNumber);
      this.#applyStat(stats, matchCount, hasBonus);
    }
    return stats;
  }

  #countMatch(ticket, winningNumbers) {
    let matchedCount = 0;
    for (const number of ticket) {
      if (winningNumbers.includes(number)) {
        matchedCount += 1;
      }
    }
    return matchedCount;
  }

  #applyStat(stats, matchedCount, hasBonus) {
    if (matchedCount === 6) {
      stats.six += 1;
      return;
    }
    if (matchedCount === 5 && hasBonus) {
      stats.fiveBonus += 1;
      return;
    }
    if (matchedCount === 5) {
      stats.five += 1;
      return;
    }

    if (matchedCount === 4) {
      stats.four += 1;
      return;
    }
    if (matchedCount === 3) {
      stats.three += 1;
    }
  }

  #printStats(stats, purchaseAmount) {
    Console.print("");
    Console.print("당첨 통계");
    Console.print("---");
    Console.print(`${PRIZE_TABLE.three.label}${stats.three}개`);
    Console.print(`${PRIZE_TABLE.four.label}${stats.four}개`);
    Console.print(`${PRIZE_TABLE.five.label}${stats.five}개`);
    Console.print(`${PRIZE_TABLE.fiveBonus.label}${stats.fiveBonus}개`);
    Console.print(`${PRIZE_TABLE.six.label}${stats.six}개`);

    const profitRate = this.#calculateProfitRate(stats, purchaseAmount);
    Console.print(`총 수익률은 ${profitRate}%입니다.`);
  }

  #calculateProfitRate(stats, purchaseAmount) {
    const totalPrize =
      stats.three * PRIZE_TABLE.three.money +
      stats.four * PRIZE_TABLE.four.money +
      stats.five * PRIZE_TABLE.five.money +
      stats.fiveBonus * PRIZE_TABLE.fiveBonus.money +
      stats.six * PRIZE_TABLE.six.money;

    const rate = (totalPrize / purchaseAmount) * 100;
    const rounded = Math.round(rate * 10) / 10;
    return new Intl.NumberFormat("ko-KR", {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1,
    }).format(rounded);
  }
}

export default App;
