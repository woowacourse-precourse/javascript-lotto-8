import { PRIZE } from '../constants/lotto.js';

class LottoResult {
  constructor(lottos, winningNumbers, bonusNumber) {
    this.lottos = lottos;
    this.winningNumbers = winningNumbers;
    this.bonusNumber = bonusNumber;
    this.result = this.#initializeResult();
    this.#calculateResults();
  }

  #initializeResult() {
    return {
      FIRST: 0,
      SECOND: 0,
      THIRD: 0,
      FOURTH: 0,
      FIFTH: 0,
    };
  }

  #calculateResults() {
    this.lottos.forEach((lotto) => {
      const matchCount = this.#countMatches(lotto);
      const rank = this.#determineRank(matchCount, lotto);
      if (!rank) return;
      this.result[rank] += 1;
    });
  }

  #countMatches(lotto) {
    return lotto
      .getNumbers()
      .filter((num) => this.winningNumbers.includes(num)).length;
  }

  #determineRank(matchCount, lotto) {
    if (matchCount === PRIZE.FIRST.MATCH) return 'FIRST';
    if (matchCount === PRIZE.SECOND.MATCH && this.#isBonusMatched(lotto)) return 'SECOND';
    if (matchCount === PRIZE.THIRD.MATCH) return 'THIRD';
    if (matchCount === PRIZE.FOURTH.MATCH) return 'FOURTH';
    if (matchCount === PRIZE.FIFTH.MATCH) return 'FIFTH';
    return null;
  }

  #isBonusMatched(lotto) {
    return lotto.getNumbers().includes(this.bonusNumber);
  }

  getResult() {
    return this.result;
  }
}

export default LottoResult;
