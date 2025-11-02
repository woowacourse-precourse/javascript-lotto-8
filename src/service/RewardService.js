import LottoRank from '../model/LottoRank.js';

class RewardService {
  #winningNumbers;

  #bonusNumber;

  #summary;

  constructor(winningNumbers, bonusNumber, lottos) {
    this.#winningNumbers = winningNumbers;
    this.#bonusNumber = bonusNumber;
    this.#summary = this.#initSummary(lottos);
  }

  getSummary() {
    return this.#summary;
  }

  getProfit(totalAmount) {
    const totalReward = this.#summary.reduce(
      (acc, rank) => acc + rank.reward * rank.count,
      0
    );
    return ((totalReward / totalAmount) * 100).toFixed(1);
  }

  // 등수별 통계 반환
  #initSummary(lottos) {
    const summary = LottoRank.createEmptySummary();

    lottos.forEach((lotto) => {
      const matchCount = this.#winningNumbers.matchCount(lotto);
      const hasBonus = this.#bonusNumber.isIncludeLotto(lotto);
      const rank = LottoRank.findRank(matchCount, hasBonus);
      if (!rank) return;

      const target = summary.find((s) => s.label === rank.label);
      if (target) target.count += 1;
    });

    return summary;
  }
}

export default RewardService;
