import LOTTO_CONFIG from '../constants/lottoConfig.js';

class WinningStatistics {
  #winningCounts;
  #totalEarnings;
  #purchaseAmount;

  constructor(purchaseAmount) {
    this.#winningCounts = new Array(5).fill(0);
    this.#totalEarnings = 0;
    this.#purchaseAmount = purchaseAmount;
  }

  addResult(matchingCount, bonusMatched) {
    const rank = this.#calculateRank(matchingCount, bonusMatched);
    if (rank === null) return;
    this.#winningCounts[rank] += 1;
    this.#totalEarnings += this.#getPrizeAmount(rank);
  }

  #calculateRank(matchingCount, bonusMatched) {
    if (matchingCount === 6) return 0;
    if (matchingCount === 5 && bonusMatched) return 1;
    if (matchingCount === 5) return 2;
    if (matchingCount === 4) return 3;
    if (matchingCount === 3) return 4;
    return null;
  }

  #getPrizeAmount(rank) {
    const PRIZES = [
      LOTTO_CONFIG.FIRST_PRIZE_AMOUNT,
      LOTTO_CONFIG.SECOND_PRIZE_AMOUNT,
      LOTTO_CONFIG.THIRD_PRIZE_AMOUNT,
      LOTTO_CONFIG.FOURTH_PRIZE_AMOUNT,
      LOTTO_CONFIG.FIFTH_PRIZE_AMOUNT,
    ];
    return PRIZES[rank];
  }

  getWinningCounts() {
    return this.#winningCounts;
  }

  getEarningRate() {
    return (this.#totalEarnings / this.#purchaseAmount) * 100;
  }
}

export default WinningStatistics;
