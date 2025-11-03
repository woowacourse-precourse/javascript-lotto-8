import { PRIZE } from '../constants/lotto.js';

class LottoResult {
  constructor(lottos, winningNumbers, bonusNumber) {
    this.lottos = lottos;
    this.winningNumbers = winningNumbers;
    this.bonusNumber = bonusNumber;
    this.result = this.#calculateResults();
  }

  #calculateResults() {
    const result = {
      FIRST: 0,
      SECOND: 0,
      THIRD: 0,
      FOURTH: 0,
      FIFTH: 0,
    };

    this.lottos.forEach((lotto) => {
      const numbers = lotto.getNumbers();
      const matchCount = numbers.filter((num) =>
        this.winningNumbers.includes(num),
      ).length;

      if (matchCount === PRIZE.FIRST.MATCH) result.FIRST += 1;
      else if (
        matchCount === PRIZE.SECOND.MATCH &&
        numbers.includes(this.bonusNumber)
      )
        result.SECOND += 1;
      else if (matchCount === PRIZE.THIRD.MATCH) result.THIRD += 1;
      else if (matchCount === PRIZE.FOURTH.MATCH) result.FOURTH += 1;
      else if (matchCount === PRIZE.FIFTH.MATCH) result.FIFTH += 1;
    });

    return result;
  }

  getResult() {
    return this.result;
  }
}

export default LottoResult;
