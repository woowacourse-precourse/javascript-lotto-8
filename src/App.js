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

  #parseCommaNumbers(str) {
    if (typeof str !== "string") return null;
    const parts = str
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    if (parts.length !== 6) return null;
    const nums = parts.map((p) => Number(p));
    if (nums.some((n) => !Number.isInteger(n))) return null;
    return nums;
  }

  #validateWinning(nums) {
    if (nums.length !== 6)
      throw new Error("[ERROR] 로또 번호는 6개여야 합니다.");
    const seen = new Set();
    for (const n of nums) {
      if (n < 1 || n > 45) {
        throw new Error("[ERROR] 로또 번호는 1부터 45 사이의 숫자여야 합니다.");
      }
      if (seen.has(n)) {
        throw new Error("[ERROR] 로또 번호는 중복될 수 없습니다.");
      }
      seen.add(n);
    }
  }

  async #readWinningNumbers() {
    while (true) {
      Console.print("당첨 번호를 입력해 주세요.");
      const raw = await Console.readLineAsync();
      const nums = this.#parseCommaNumbers(raw);
      if (!nums) {
        Console.print("[ERROR] 로또 번호는 1부터 45 사이의 숫자여야 합니다.");
        continue;
      }
      try {
        this.#validateWinning(nums);
        return new Set(nums);
      } catch (e) {
        Console.print(e.message);
      }
    }
  }

  async #readBonusNumber(winningSet) {
    while (true) {
      Console.print("보너스 번호를 입력해 주세요.");
      const raw = await Console.readLineAsync();
      const n = Number(raw?.trim());
      if (!Number.isInteger(n) || n < 1 || n > 45) {
        Console.print("[ERROR] 로또 번호는 1부터 45 사이의 숫자여야 합니다.");
        continue;
      }
      if (winningSet.has(n)) {
        Console.print("[ERROR] 보너스 번호는 당첨 번호와 중복될 수 없습니다.");
        continue;
      }
      return n;
    }
  }

  #countMatch(nums, winningSet) {
    let m = 0;
    for (const n of nums) if (winningSet.has(n)) m++;
    return m;
  }

  #decideRank(matchCount, hasBonus) {
    if (matchCount === 6) return 0;
    if (matchCount === 5 && hasBonus) return 1;
    if (matchCount === 5) return 2;
    if (matchCount === 4) return 3;
    if (matchCount === 3) return 4;
    return -1;
  }

  #getRankCounts(tickets, winningSet, bonus) {
    const counts = [0, 0, 0, 0, 0];
    for (const t of tickets) {
      const nums = t.getNumbers();
      const match = this.#countMatch(nums, winningSet);
      const rank = this.#decideRank(match, nums.includes(bonus));
      if (rank !== -1) counts[rank] += 1;
    }
    return counts;
  }
  #getTotalPrize(rankCounts) {
    const prizes = [2000000000, 30000000, 1500000, 50000, 5000];
    let sum = 0;
    for (let i = 0; i < 5; i++) sum += rankCounts[i] * prizes[i];
    return sum;
  }

  #calcProfitRate(totalPrize, amount) {
    const rate = (totalPrize / amount) * 100;
    return Number(rate.toFixed(1));
  }

  #printStatistics(rankCounts, profitRate) {
    Console.print("당첨 통계");
    Console.print("---");
    Console.print(`3개 일치 (5,000원) - ${rankCounts[4]}개`);
    Console.print(`4개 일치 (50,000원) - ${rankCounts[3]}개`);
    Console.print(`5개 일치 (1,500,000원) - ${rankCounts[2]}개`);
    Console.print(
      `5개 일치, 보너스 볼 일치 (30,000,000원) - ${rankCounts[1]}개`
    );
    Console.print(`6개 일치 (2,000,000,000원) - ${rankCounts[0]}개`);
    Console.print(`총 수익률은 ${profitRate}%입니다.`);
  }

  async run() {
    const amount = await this.#readPurchaseAmount();
    const tickets = this.#issueTickets(amount / 1000);
    this.#printPurchase(tickets);

    const winningSet = await this.#readWinningNumbers();
    const bonus = await this.#readBonusNumber(winningSet);

    const rankCounts = this.#getRankCounts(tickets, winningSet, bonus);
    const totalPrize = this.#getTotalPrize(rankCounts);
    const profitRate = this.#calcProfitRate(totalPrize, amount);

    this.#printStatistics(rankCounts, profitRate);
  }
}

export default App;
