import { PRIZE_MONEY } from './Constant.js';

class LottoCalculator {
  static #createInitialStatistics() {
    const statistics = new Map();
    PRIZE_MONEY.forEach((_, key) => {
      statistics.set(key, 0);
    });
    return statistics;
  }

  static calculate(lottos, winningNumbers, bonusNumber) {
    const statistics = this.#createInitialStatistics();

    lottos.forEach((lotto) => {
      const matchCount = lotto.match(winningNumbers);
      const hasBonus = lotto.hasBonus(bonusNumber);

      this.#updateStatistics(statistics, matchCount, hasBonus);
    });

    return statistics;
  }

  static #updateStatistics(statistics, matchCount, hasBonus) {
    // 6개 일치 == 1등
    if (matchCount === 6) {
      statistics.set(6, statistics.get(6) + 1);
      return; 
    }

    // 5개 일치 + 보너스 == 2등
    if (matchCount === 5 && hasBonus) {
      statistics.set('BONUS', statistics.get('BONUS') + 1);
      return;
    }

    // 3 ~ 5등
    if (statistics.has(matchCount)) {
      statistics.set(matchCount, statistics.get(matchCount) + 1);
    }
  }
}

export default LottoCalculator;