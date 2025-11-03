import { PRIZE } from '../constants/lotto.js';

class ProfitCalculator {
  static calculate(winningStats, purchaseAmount) {
    const totalPrize = Object.entries(winningStats).reduce(
      (acc, [rank, count]) => acc + (PRIZE[rank]?.AMOUNT || 0) * count,
      0,
    );

    const profitRate = (totalPrize / purchaseAmount) * 100;
    return profitRate.toFixed(1);
  }
}

export default ProfitCalculator;
