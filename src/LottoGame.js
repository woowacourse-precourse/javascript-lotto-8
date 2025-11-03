import { Random } from '@woowacourse/mission-utils';
import { LOTTO_RULE, WINNING_CRITERIA, RANKING } from './utils/constants.js';
import Lotto from './Lotto.js';

class LottoGame {
  #lottos = [];
  #winningNumbers = [];
  #bonusNumber = 0;
  #purchaseAmount = 0;

  constructor(purchaseAmount) {
    this.#purchaseAmount = purchaseAmount;
    this.#generateLottos();
  }

  // 로또 생성 기능
  #getLottoCount() {
    return this.#purchaseAmount / LOTTO_RULE.PRICE;
  }

  #generateSingleLotto() {
    const numbers = Random.pickUniqueNumbersInRange(
      LOTTO_RULE.MIN_NUMBER,
      LOTTO_RULE.MAX_NUMBER,
      LOTTO_RULE.COUNT
    );
    return new Lotto(numbers);
  }

  #generateLottos() {
    const lottoCount = this.#getLottoCount();
    for (let i = 0; i < lottoCount; i++) {
      this.#lottos.push(this.#generateSingleLotto());
    }
  }

  // 당첨 번호 설정 기능
  setWinningNumbers(numbers) {
    this.#winningNumbers = numbers;
  }

  setBonusNumber(number) {
    this.#bonusNumber = number;
  }

  // 당첨 통계 계산 로직
  #checkMatch(lotto) {
    const lottoNumbers = lotto.getNumbers();
    const matchCount = lottoNumbers.filter(number => this.#winningNumbers.includes(number)).length;
    const hasBonus = lottoNumbers.includes(this.#bonusNumber);
    
    return { matchCount, hasBonus };
  }

  // 등수 판별
  #determineRank({ matchCount, hasBonus }) {
    for (const rank of WINNING_CRITERIA) {
      if (matchCount < rank.match) continue; // 3개 미만은 확인 불필요

      if (this.#isMatchingRank(matchCount, hasBonus, rank)) {
        return rank;
      }
    }
    return RANKING.NONE;
  }

  #isMatchingRank(matchCount, hasBonus, rank) {
    if (matchCount !== rank.match) return false;
    
    // 5개 번호가 일치할 경우, 보너스 번호 확인
    if (matchCount === 5) {
      return hasBonus === rank.bonus;
    }

    // 3개, 4개, 6개를 맞춘 경우 보너스 번호 확인 없이 true 반환
    return true;
  }

  // 통계 집계
  getWinningStatistics() {
    const statistics = WINNING_CRITERIA.reduce((acc, rank) => {
      acc[rank.text] = 0;
      return acc;
    }, {});

    this.#lottos.forEach(lotto => {
      const matchResult = this.#checkMatch(lotto);
      const rank = this.#determineRank(matchResult);
      this.#incrementStatistic(statistics, rank);
    });

    return statistics;
  }

  #incrementStatistic(statistics, rank) {
    if (rank !== RANKING.NONE) {
      statistics[rank.text] += 1;
    }
  }

  // 수익률 계산
  getProfitRate(statistics) {
    const totalPrize = this.#calculateTotalPrize(statistics);
    const rate = (totalPrize / this.#purchaseAmount) * 100;
    
    return this.#formatProfitRate(rate);
  }

  #calculateTotalPrize(statistics) {
    let totalPrize = 0;
    WINNING_CRITERIA.forEach(rank => {
      totalPrize += rank.prize * statistics[rank.text];
    });
    return totalPrize;
  }

  #formatProfitRate(rate) {
    const roundedRate = Math.round(rate * 10) / 10;
    return roundedRate.toFixed(1);
  }

  getLottos() {
    return this.#lottos;
  }
}

export default LottoGame;