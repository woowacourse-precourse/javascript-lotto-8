// src/LottoWinningChecker.js
import { Console } from "@woowacourse/mission-utils";
import Lotto from "./Lotto.js";

class LottoWinningChecker {
  #winningNumbers;
  #bonusNumber;

  #WINNING_INFO = {
    FIRST: "6개 일치",
    SECOND: "5개 일치, 보너스 볼 일치",
    THIRD: "5개 일치",
    FOURTH: "4개 일치",
    FIFTH: "3개 일치",
    NONE: "낙첨",
  };

  #PRIZE = {
    FIRST: 2000000000,
    SECOND: 30000000,
    THIRD: 1500000,
    FOURTH: 50000,
    FIFTH: 5000,
  };

  constructor(winningNumbers, bonusNumber) {
    this.#winningNumbers = [...winningNumbers];
    this.#bonusNumber = bonusNumber;
    if (new Set(this.#winningNumbers).has(this.#bonusNumber)) {
      throw new Error("[ERROR] 보너스 번호는 당첨 번호와 중복될 수 없습니다.");
    }
  }

  get winningNumbers() {
    return [...this.#winningNumbers];
  }

  get bonusNumber() {
    return this.#bonusNumber;
  }

  /**
   * @param {Lotto[]} lottos
   * @return {void}
   */
  checkWinning(lottos) {
    const COUNTER = {
      FIRST: 0,
      SECOND: 0,
      THIRD: 0,
      FOURTH: 0,
      FIFTH: 0,
      NONE: 0,
    };

    lottos.forEach((lotto) => {
      this.#validateLotto(lotto);
      const MATCH = lotto.matchCount(this.#winningNumbers);
      const RANK = this.#decideRank(MATCH, lotto);
      COUNTER[RANK] += 1;
    });

    this.#showResults(COUNTER);
  }

  #validateLotto(lotto) {
    if (!(lotto instanceof Lotto)) {
      throw new Error("[ERROR] 유효한 로또 객체가 아닙니다.");
    }
  }

  #decideRank(matchCount, lotto) {
    if (matchCount === 6) return "FIRST";
    if (matchCount === 5 && lotto.hasBonus(this.#bonusNumber)) return "SECOND";
    if (matchCount === 5) return "THIRD";
    if (matchCount === 4) return "FOURTH";
    if (matchCount === 3) return "FIFTH";
    return "NONE";
  }

  #showResults(counter) {
    Console.print("당첨 통계");
    Console.print("---");
    for (const [RANK, PRIZE] of Object.entries(this.#PRIZE)) {
      const COUNT = counter[RANK];
      Console.print(
        `${this.#WINNING_INFO[RANK]} (${this.#formatNumber(
          PRIZE
        )}원) - ${COUNT}개`
      );
    }
    Console.print(`총 수익률은 ${this.#calculateYield(counter)}%입니다.`);
  }

  #calculateYield(counter) {
    let totalPrize = 0;
    for (const [RANK, COUNT] of Object.entries(counter)) {
      const PRIZE = this.#PRIZE[RANK] ?? 0;
      totalPrize += PRIZE * COUNT;
    }

    const T = 1000 * Object.values(counter).reduce((a, b) => a + b, 0);
    if (T === 0) return 0;

    const YIELD_RATE = (totalPrize / T) * 100;
    return Math.round(YIELD_RATE * 100) / 100; // 소수점 둘째 자리 반올림
  }

  #formatNumber(n) {
    return n.toLocaleString("en-US");
  }
}

export default LottoWinningChecker;
