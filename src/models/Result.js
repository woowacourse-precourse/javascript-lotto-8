import { PRIZE } from "../constants/index.js";

export class Result {
  constructor(lottos, draw) {
    this.results = this.calculateRanks(lottos, draw);
  }

  calculateRanks(lottos, draw) {
    const ranks = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };

    lottos.forEach((lotto) => {
      const { count, hasBonus } = draw.match(lotto);
      const rank = this.getRank(count, hasBonus);
      if (rank !== null) ranks[rank]++;
    });
    return ranks;
  }

  getRank(count, hasBonus) {
    for (const prize of PRIZE) {
      if (count === prize.matchCount && prize.bonusMatch === hasBonus) {
        return prize.rank;
      }
    }
    return null;
  }

  getReturnRate(purchaseAmount) {
    let totalPrize = 0;

    PRIZE.forEach((prize) => {
      totalPrize += this.results[prize.rank] * prize.amount;
    });

    const rate = (totalPrize / purchaseAmount) * 100;
    return Math.round(rate * 100) / 100;
  }

  getResults() {
    return this.results;
  }
}
