import LottoMatcher from './LottoMatcher.js';

class LottoStatistics {
  static PRIZES = {
    FIFTH: 5_000,
    FOURTH: 50_000,
    THIRD: 1_500_000,
    SECOND: 30_000_000,
    FIRST: 2_000_000_000,
  };

  static LOTTO_PRICE = 1_000;

  /**
   * 여러 로또의 당첨 통계를 집계합니다.
   * @param {Lotto[]} lottos - 발행된 로또 배열
   * @param {WinningNumbers} winningNumbers - 당첨 번호와 보너스 번호
   * @returns {Object} 등급별 당첨 개수 객체
   */
  static calculateStatistics(lottos, winningNumbers) {
    const statistics = {
      rank3: 0,
      rank4: 0,
      rank5: 0,
      rank5Bonus: 0,
      rank6: 0,
    };

    lottos.forEach((lotto) => {
      const rank = LottoMatcher.match(lotto, winningNumbers);
      this.#incrementRankCount(statistics, rank);
    });

    return statistics;
  }

  /**
   * 등급에 따라 통계를 증가시킵니다.
   * @private
   * @param {Object} statistics - 통계 객체
   * @param {number} rank - 당첨 등급
   */
  static #incrementRankCount(statistics, rank) {
    const rankMapping = {
      [LottoMatcher.RANK.FIRST]: 'rank6',
      [LottoMatcher.RANK.SECOND]: 'rank5Bonus',
      [LottoMatcher.RANK.THIRD]: 'rank5',
      [LottoMatcher.RANK.FOURTH]: 'rank4',
      [LottoMatcher.RANK.FIFTH]: 'rank3',
    };

    const key = rankMapping[rank];
    if (key) {
      statistics[key]++;
    }
  }

  /**
   * 총 수익률을 계산합니다.
   * @param {number} purchaseAmount - 총 구입 금액
   * @param {Object} statistics - 등급별 당첨 개수 객체
   * @returns {string} 수익률 문자열 (소수점 둘째 자리 반올림)
   */
  static calculateProfitRate(purchaseAmount, statistics) {
    const totalPrize = this.#calculateTotalPrize(statistics);
    const profitRate = (totalPrize / purchaseAmount) * 100;

    return profitRate.toFixed(1);
  }

  /**
   * 총 당첨금액을 계산합니다.
   * @private
   * @param {Object} statistics - 등급별 당첨 개수 객체
   * @returns {number} 총 당첨금액
   */
  static #calculateTotalPrize(statistics) {
    return (
      statistics.rank3 * this.PRIZES.FIFTH +
      statistics.rank4 * this.PRIZES.FOURTH +
      statistics.rank5 * this.PRIZES.THIRD +
      statistics.rank5Bonus * this.PRIZES.SECOND +
      statistics.rank6 * this.PRIZES.FIRST
    );
  }
}

export default LottoStatistics;
