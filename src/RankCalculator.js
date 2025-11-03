import { RANK } from "./Constants.js";

class RankCalculator {
  static calculateResults(lottoNumbers, winningNumbers, bonusNumber) {
    const rankCounts = {
      [RANK.FIFTH]: 0,
      [RANK.FOURTH]: 0,
      [RANK.THIRD]: 0,
      [RANK.SECOND]: 0,
      [RANK.FIRST]: 0,
    };

    lottoNumbers.forEach((lotto) => {
      const matchCount = lotto.countMatches(winningNumbers);
      const hasBonus = lotto.hasBonus(bonusNumber);
      const rank = RankCalculator.determineRank(matchCount, hasBonus);

      if (rank) {
        rankCounts[rank]++;
      }
    });

    return rankCounts;
  }

  static determineRank(matchCount, hasBonus) {
    if (matchCount === 6) return 1;
    if (matchCount === 5 && hasBonus) return 2;
    if (matchCount === 5) return 3;
    if (matchCount === 4) return 4;
    if (matchCount === 3) return 5;
    return null;
  }
}

export default RankCalculator;
