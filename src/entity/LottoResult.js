import { PRIZE } from '../constants/LottoConstants.js';

class LottoResult {
  #rank;

  constructor(lottos, lottoDraw) {
    this.#rank = this.#calculateRanks(lottos, lottoDraw);
  }

  #calculateRanks(lottos, lottoDraw) {
    const counts = this.#initializeRankCounts();

    lottos.forEach((lotto) => {
      const rank = this.#getRank(lotto, lottoDraw);
      if (rank !== null) {
        counts[rank] += 1;
      }
    });

    return counts;
  }

  #initializeRankCounts() {
    return { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  }

  #getRank(lotto, lottoDraw) {
    const { matchCount, hasBonus } = lottoDraw.match(lotto);
    return this.#determineRank(matchCount, hasBonus);
  }

  #determineRank(matchCount, hasBonus) {
    if (matchCount === 6) return 1;
    if (matchCount === 5 && hasBonus) return 2;
    if (matchCount === 5) return 3;
    if (matchCount === 4) return 4;
    if (matchCount === 3) return 5;

    return null;
  }

  #getPrize() {
    let total = 0;

    for (let i = 1; i <= 5; i++) {
      total += PRIZE[i] * this.#rank[i];
    }

    return total;
  }

  calculateProfit(purchaseAmount) {
    const total = this.#getPrize();
    const rate = (total / purchaseAmount) * 100;
    return Math.round(rate * 100) / 100;
  }

  getRank() {
    return this.#rank;
  }
}

export default LottoResult;
