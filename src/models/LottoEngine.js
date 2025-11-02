import { RULE } from '../utils/constants';
import LottoGenerator from './LottoGenerator';

class LottoEngine {
  static generateLottos(purchaseAmount) {
    const count = purchaseAmount / RULE.LOTTO_PRICE;

    return Array.from({ length: count }, () => LottoGenerator.generate());
  }

  static calculateResult(lottos, winningLotto, bonusNumber) {}

  static calculateProfitRate(resultStats, purchaseAmount) {}
}

export default LottoEngine;
