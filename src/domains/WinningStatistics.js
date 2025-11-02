import LOTTO_CONFIG from '../constants/lottoConfig.js';
import RANK from '../constants/rank.js';

class WinningStatistics {
  #winningCounts;
  #totalEarnings;
  #purchaseAmount;

  constructor(purchaseAmount) {
    this.#winningCounts = new Map([
      [RANK.FIRST, 0],
      [RANK.SECOND, 0],
      [RANK.THIRD, 0],
      [RANK.FOURTH, 0],
      [RANK.FIFTH, 0],
    ]);
    this.#totalEarnings = 0;
    this.#purchaseAmount = purchaseAmount;
  }

  addResult(matchingCount, bonusMatched) {
    const rank = this.#calculateRank(matchingCount, bonusMatched);
    if (rank === RANK.NONE) return;
    this.#winningCounts.set(rank, this.#winningCounts.get(rank) + 1);
    this.#totalEarnings += this.#getPrizeAmount(rank);
  }

  #calculateRank(matchingCount, bonusMatched) {
    if (matchingCount === 6) return RANK.FIRST;
    if (matchingCount === 5 && bonusMatched) return RANK.SECOND;
    if (matchingCount === 5) return RANK.THIRD;
    if (matchingCount === 4) return RANK.FOURTH;
    if (matchingCount === 3) return RANK.FIFTH;
    return RANK.NONE;
  }

  #getPrizeAmount(rank) {
    const PRIZES = {
      [RANK.FIRST]: LOTTO_CONFIG.FIRST_PRIZE_AMOUNT,
      [RANK.SECOND]: LOTTO_CONFIG.SECOND_PRIZE_AMOUNT,
      [RANK.THIRD]: LOTTO_CONFIG.THIRD_PRIZE_AMOUNT,
      [RANK.FOURTH]: LOTTO_CONFIG.FOURTH_PRIZE_AMOUNT,
      [RANK.FIFTH]: LOTTO_CONFIG.FIFTH_PRIZE_AMOUNT,
    };
    return PRIZES[rank];
  }

  getWinningCounts() {
    return new Map(this.#winningCounts);
  }

  getEarningRate() {
    return (this.#totalEarnings / this.#purchaseAmount) * 100;
  }
}

export default WinningStatistics;
