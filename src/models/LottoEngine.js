import { RULE } from '../utils/constants';
import LottoGenerator from './LottoGenerator';

class LottoEngine {
  static generateLottos(purchaseAmount) {
    const count = purchaseAmount / RULE.LOTTO_PRICE;

    return Array.from({ length: count }, () => LottoGenerator.generate());
  }

  static calculateResult(lottos, winningLotto, bonusNumber) {
    const resultStats = { 3: 0, 4: 0, 5: 0, 5.5: 0, 6: 0 };

    lottos.forEach((lotto) => {
      const matchCount = winningLotto.countMatches(lotto.getNumbers());

      if (matchCount === 5 && lotto.contains(bonusNumber)) {
        resultStats[5.5] += 1;
      } else if (matchCount >= 3) {
        resultStats[matchCount] += 1;
      }
    });

    return resultStats;
  }

  static calculateProfitRate(resultStats, purchaseAmount) {}
}

export default LottoEngine;
