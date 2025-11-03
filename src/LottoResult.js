class LottoResult {
  #rankCounts = new Map();

  constructor() {
    for (let i = 1; i <= 5; i++) {
      this.#rankCounts.set(i, 0);
    }
  }

  add(rank) {
    if (rank >= 1 && rank <= 5) {
      this.#rankCounts.set(rank, this.#rankCounts.get(rank) + 1);
    }
  }

  getStatistics() {
    return this.#rankCounts;
  }

  getTotalPrize() {
    const prizeTable = {
      1: 2000000000,
      2: 30000000,
      3: 1500000,
      4: 50000,
      5: 5000,
    };

    let total = 0;
    for (let [rank, count] of this.#rankCounts.entries()) {
      total += prizeTable[rank] * count;
    }
    return total;
  }

  calculateProfitRate(purchaseAmount) {
    const totalPrize = this.getTotalPrize();
    const rate = (totalPrize / purchaseAmount) * 100;
    return rate.toFixed(1);
  }
}

export default LottoResult;
