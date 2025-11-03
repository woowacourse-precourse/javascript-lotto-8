import { PRIZES } from "./Rank.js";

class Result {
  constructor() {
    this.rankCounts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  }

  addRank(rank) {
    if (rank) this.rankCounts[rank.rank]++;
  }

  calculate(lottoBundle, lottoJudge) {
    lottoBundle.forEach((lotto) => {
      const rank = lottoJudge.judge(lotto);
      this.addRank(rank);
    });
  }

  getTotalPrize() {
    return Object.entries(this.rankCounts).reduce((total, [rank, count]) => {
      const prize = PRIZES[rank] ?? 0;
      return total + prize * count;
    }, 0);
  }

  getProfitRate(purchaseAmount) {
    const totalPrize = this.getTotalPrize();
    return ((totalPrize / purchaseAmount) * 100).toFixed(1);
  }

  getRankCounts() {
    return this.rankCounts;
  }
}

export default Result;
