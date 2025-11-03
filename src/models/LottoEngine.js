import { RULE } from '../utils/constants.js';
import LottoGenerator from './LottoGenerator.js';

class LottoEngine {
  static generateLottos(purchaseAmount) {
    const count = purchaseAmount / RULE.LOTTO_PRICE;

    return Array.from({ length: count }, () => LottoGenerator.generate());
  }

  static calculateResult(lottos, winningLotto, bonusNumber) {
    const resultStats = Object.fromEntries(
      RULE.RESULT_ORDER.map((key) => [key, 0])
    );

    lottos.forEach((lotto) => {
      this.#updateResult(resultStats, lotto, winningLotto, bonusNumber);
    });

    return resultStats;
  }

  static #updateResult(resultStats, lotto, winningLotto, bonusNumber) {
    const matchCount = winningLotto.countMatches(lotto.getNumbers());

    if (matchCount < 3) return;

    let rank = matchCount;

    if (matchCount === 5 && lotto.contains(bonusNumber)) {
      rank = 5.5;
    }

    resultStats[rank] += 1;
  }

  static calculateProfitRate(resultStats, purchaseAmount) {
    if (purchaseAmount === 0) {
      return 0;
    }

    let totalProfit = 0;

    Object.entries(resultStats).forEach(([matchCount, count]) => {
      if (count > 0) {
        totalProfit += RULE.PRIZE_TABLE[matchCount] * count;
      }
    });

    const rate = (totalProfit / purchaseAmount) * 100;

    // 소수점 둘째 자리에서 반올림(첫째 자리까지 표시)
    // 62.875 * 10 = 628.75 -> Math.round = 629 -> /10 = 62.9
    return Math.round(rate * 10) / 10;
  }
}

export default LottoEngine;
