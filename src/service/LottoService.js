import { Random } from "@woowacourse/mission-utils";
import Lotto from "../Lotto.js";

class LottoService {
  issueTickets(count) {
    const tickets = [];
    for (let i = 0; i < count; i++) {
      const nums = Random.pickUniqueNumbersInRange(1, 45, 6).sort(
        (a, b) => a - b
      );
      tickets.push(new Lotto(nums));
    }
    return tickets;
  }

  countMatch(nums, winningSet) {
    return 0;
  }
  decideRank(matchCount, hasBonus) {
    return -1;
  }
  getRankCounts(tickets, winningSet, bonus) {
    return [0, 0, 0, 0, 0];
  }
  getTotalPrize(rankCounts) {
    return 0;
  }
  calcProfitRate(totalPrize, amount) {
    const rate = (totalPrize / amount) * 100;
    return Number(rate.toFixed(1));
  }
}

export default LottoService;
