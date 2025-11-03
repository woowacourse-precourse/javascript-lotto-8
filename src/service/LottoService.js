import { Random } from "@woowacourse/mission-utils";
import Lotto from "../Lotto.js";
import { LOTTO } from "../constants/Const.js";

class LottoService {
  issueTickets(count) {
    const tickets = [];
    for (let i = 0; i < count; i++) {
      const nums = Random.pickUniqueNumbersInRange(
        LOTTO.MIN,
        LOTTO.MAX,
        LOTTO.SIZE
      ).sort((a, b) => a - b);
      tickets.push(new Lotto(nums));
    }
    return tickets;
  }

  countMatch(nums, winningSet) {
    let m = 0;
    for (const n of nums) if (winningSet.has(n)) m++;
    return m;
  }

  decideRank(matchCount, hasBonus) {
    if (matchCount === 6) return 0; // 1등
    if (matchCount === 5 && hasBonus) return 1; // 2등
    if (matchCount === 5) return 2; // 3등
    if (matchCount === 4) return 3; // 4등
    if (matchCount === 3) return 4; // 5등
    return -1;
  }

  getRankCounts(tickets, winningSet, bonus) {
    const counts = [0, 0, 0, 0, 0];
    for (const t of tickets) {
      const nums = t.getNumbers();
      const m = this.countMatch(nums, winningSet);
      const rank = this.decideRank(m, nums.includes(bonus));
      if (rank !== -1) counts[rank] += 1;
    }
    return counts;
  }

  getTotalPrize(rankCounts) {
    let sum = 0;
    for (let i = 0; i < 5; i++) sum += rankCounts[i] * LOTTO.PRIZES[i];
    return sum;
  }

  calcProfitRate(totalPrize, amount) {
    const rate = (totalPrize / amount) * 100;
    return Number(rate.toFixed(1));
  }
}

export default LottoService;
