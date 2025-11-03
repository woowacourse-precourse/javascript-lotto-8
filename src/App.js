import { Console, Random } from "@woowacourse/mission-utils";
import Lotto from "./Lotto.js";
import InputView from "./view/InputView.js";
import OutputView from "./view/OutputView.js";

class App {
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

  async run() {
    const amount = await InputView.readPurchaseAmount();
    const tickets = this.#issueTickets(amount / 1000);
    OutputView.printPurchase(tickets);

    const winningSet = await InputView.readWinningNumbers();
    const bonus = await InputView.readBonusNumber(winningSet);

    const rankCounts = this.#getRankCounts(tickets, winningSet, bonus);
    const totalPrize = this.#getTotalPrize(rankCounts);
    const profitRate = this.#calcProfitRate(totalPrize, amount);

    OutputView.printStatistics(rankCounts, profitRate);
  }
}

export default App;
