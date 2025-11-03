class WinningService {
  static getMatchedCount(lotto, winningNumbers) {
    return lotto.filter((num) => winningNumbers.includes(num)).length;
  }

  static checkIsMatchedBonus(lotto, bonusNumber) {
    return lotto.includes(bonusNumber);
  }

  static calculateWinningResults(boughtLottos, winningNumbers, bonusNumber) {
    const results = {
      3: 0,
      4: 0,
      5: 0,
      "5+bonus": 0,
      6: 0,
    };

    boughtLottos.forEach((lotto) => {
      const matchCount = this.getMatchedCount(lotto, winningNumbers);
      const hasBonus = this.checkIsMatchedBonus(lotto, bonusNumber);

      if (matchCount === 3) results["3"] += 1;
      if (matchCount === 4) results["4"] += 1;
      if (matchCount === 5 && hasBonus) results["5+bonus"] += 1;
      if (matchCount === 5 && !hasBonus) results["5"] += 1;
      if (matchCount === 6) results["6"] += 1;
    });

    return results;
  }

  static calculateEarningRate(winningResults, purchaseAmount) {
    const PRIZE_MONEY = {
      3: 5000,
      4: 50000,
      5: 1500000,
      "5+bonus": 30000000,
      6: 2000000000,
    };

    let totalEarnings = 0;

    Object.keys(winningResults).forEach((key) => {
      totalEarnings += PRIZE_MONEY[key] * winningResults[key];
    });

    const earningRate =
      Math.round((totalEarnings / purchaseAmount) * 100 * 100) / 100;
    return earningRate;
  }
}

export default WinningService;
