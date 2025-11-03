import { Console, Random } from "@woowacourse/mission-utils";
import Lotto from "./Lotto.js";
import InputView from "./view/InputView.js";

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

  #printPurchase(tickets) {
    Console.print(`${tickets.length}개를 구매했습니다.`);
    for (const t of tickets) {
      Console.print(`[${t.getNumbers().join(", ")}]`);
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
    const amount = await InputView.readPurchaseAmount();
    const tickets = this.#issueTickets(amount / 1000);
    this.#printPurchase(tickets);

    const winningSet = await InputView.readWinningNumbers();
    const bonus = await InputView.readBonusNumber(winningSet);

    const rankCounts = this.#getRankCounts(tickets, winningSet, bonus);
    const totalPrize = this.#getTotalPrize(rankCounts);
    const profitRate = this.#calcProfitRate(totalPrize, amount);

    this.#printStatistics(rankCounts, profitRate);
  }
}

export default App;
