import WinningNumbers from '../domain/WinningNumbers.js';
import Lotto from '../domain/Lotto.js';

class LottoMatcher {
  static RANK = {
    NO_PRIZE: 0,
    FIFTH: 5,
    FOURTH: 4,
    THIRD: 3,
    SECOND: 2,
    FIRST: 1,
  };

  /**
   * 로또와 당첨 번호를 비교하여 등급을 판정합니다.
   * @param {Lotto} lotto - 비교할 로또
   * @param {WinningNumbers} winningNumbers - 당첨 번호
   * @returns {number} 당첨 등급 (1~5등, 0은 낙첨)
   */
  static match(lotto, winningNumbers) {
    const matchCount = this.countMatches(lotto, winningNumbers);
    const hasBonus = this.checkBonus(lotto, winningNumbers);

    return this.determineRank(matchCount, hasBonus);
  }

  /**
   * 일치하는 번호의 개수를 계산합니다.
   * 현재는 투포인터 방식을 사용합니다.
   * @param {Lotto} lotto - 비교할 로또
   * @param {WinningNumbers} winningNumbers - 당첨 번호
   * @returns {number} 일치하는 번호 개수
   */
  static countMatches(lotto, winningNumbers) {
    return this.#countMatchesWithTwoPointer(lotto, winningNumbers);
  }

  /**
   * 투포인터 방식으로 일치 개수를 계산합니다.
   * 정렬된 배열을 이용하여 효율적으로 비교합니다.
   * @private
   * @param {Lotto} lotto - 비교할 로또
   * @param {WinningNumbers} winningNumbers - 당첨 번호
   * @returns {number} 일치하는 번호 개수
   */
  static #countMatchesWithTwoPointer(lotto, winningNumbers) {
    const lottoNums = lotto.numbers;
    const winningNums = winningNumbers.winningNumbers;

    let count = 0;
    let i = 0;
    let j = 0;

    while (i < lottoNums.length && j < winningNums.length) {
      if (lottoNums[i] === winningNums[j]) {
        count++;
        i++;
        j++;
      } else if (lottoNums[i] < winningNums[j]) {
        i++;
      } else {
        j++;
      }
    }

    return count;
  }

  /**
   * Set 방식으로 일치 개수를 계산합니다.
   * Set의 has() 메서드를 이용하여 빠르게 비교합니다.
   * @private
   * @param {Lotto} lotto - 비교할 로또
   * @param {WinningNumbers} winningNumbers - 당첨 번호
   * @returns {number} 일치하는 번호 개수
   */
  static #countMatchesWithSet(lotto, winningNumbers) {
    const lottoSet = new Set(lotto.numbers);
    const winningNums = winningNumbers.winningNumbers;

    return winningNums.filter((num) => lottoSet.has(num)).length;
  }

  /**
   * 보너스 번호 일치 여부를 확인합니다.
   * @param {Lotto} lotto - 비교할 로또
   * @param {WinningNumbers} winningNumbers - 당첨 번호
   * @returns {boolean} 보너스 번호 일치 여부
   */
  static checkBonus(lotto, winningNumbers) {
    const lottoNumbers = new Set(lotto.numbers);
    return lottoNumbers.has(winningNumbers.bonusNumber);
  }

  /**
   * 일치 개수와 보너스 번호 일치 여부를 바탕으로 등급을 판정합니다.
   * @param {number} matchCount - 일치하는 번호 개수
   * @param {boolean} hasBonus - 보너스 번호 일치 여부
   * @returns {number} 당첨 등급 (1~5등, 0은 낙첨)
   */
  static determineRank(matchCount, hasBonus) {
    const conditions = [
      { match: 6, bonus: false, rank: this.RANK.FIRST },
      { match: 5, bonus: true, rank: this.RANK.SECOND },
      { match: 5, bonus: false, rank: this.RANK.THIRD },
      { match: 4, bonus: false, rank: this.RANK.FOURTH },
      { match: 3, bonus: false, rank: this.RANK.FIFTH },
    ];

    const matched = conditions.find(
      (condition) =>
        condition.match === matchCount && condition.bonus === hasBonus
    );

    return matched?.rank ?? this.RANK.NO_PRIZE;
  }
}

export default LottoMatcher;
