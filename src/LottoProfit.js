class LottoProfit {
  static calculateTotalPrize(ranks) {
    return ranks.reduce((total, rank) => {
      return total + rank.prize;
    }, 0);
  }

  static calculateProfitRate(totalPrize, purchaseAmount) {
    const profitRate = (totalPrize / purchaseAmount) * 100;
    return Math.round(profitRate * 10) / 10;
  }

  static formatProfitRate(profitRate) {
    return profitRate.toFixed(1);
  }
}

export default LottoProfit;

