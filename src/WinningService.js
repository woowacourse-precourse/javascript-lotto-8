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
}

export default WinningService;
