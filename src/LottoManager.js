import { Random } from "@woowacourse/mission-utils";
import {
  COST_PER_LOTTO,
  MIN_WINNING_MATCH,
  PRIZE_BY_MATCH_COUNT,
} from "./constants.js";
import { OutputManager } from "./OutputManager.js";
import { Validator } from "./Validator.js";
import Lotto from "./Lotto.js";
import { formatCurrency } from "./utils.js";

export class LottoManager {
  #lottoAmount;
  #lottoCount;
  #lottos = [];
  #prizeCount = {};
  #prizeAmount = 0;

  constructor(purchaseAmount) {
    Validator.validatePurchaseAmount(purchaseAmount);
    this.#lottoAmount = purchaseAmount;
    this.#lottoCount = purchaseAmount / COST_PER_LOTTO;
    OutputManager.print(`\n${this.#lottoCount}개를 구매했습니다.`);
    this.#makeLotto();
  }

  #makeLotto() {
    for (let i = 0; i < this.#lottoCount; i++) {
      const lottoNumbers = [...Random.pickUniqueNumbersInRange(1, 45, 6)].sort(
        (a, b) => a - b
      );
      const newLotto = new Lotto(lottoNumbers);
      this.#lottos.push(newLotto);
      OutputManager.print(`[${newLotto.getNumbers().join(", ")}]`);
    }
  }

  calculateWinningStatistics(winningNumbers, bonusNumber) {
    this.#calculatePrizeAmount(winningNumbers, bonusNumber);
    this.#printStatistics();
  }

  #calculatePrizeAmount(winningNumbers, bonusNumber) {
    for (let lotto of this.#lottos) {
      const result = lotto.getMatchCount(winningNumbers, bonusNumber);
      if (result < MIN_WINNING_MATCH) continue;
      this.#prizeCount[result] = (this.#prizeCount[result] || 0) + 1;
      this.#prizeAmount += PRIZE_BY_MATCH_COUNT.get(String(result)).prize;
    }
  }

  #printStatistics() {
    const ROI = parseFloat(
      ((this.#prizeAmount / this.#lottoAmount) * 100).toFixed(2)
    );
    OutputManager.print(`\n당첨 통계`);
    OutputManager.print(`---`);
    this.#printPrizeDetails();
    OutputManager.print(`총 수익률은 ${ROI}%입니다.`);
  }

  #printPrizeDetails() {
    for (let [matchCount, { prize, label }] of PRIZE_BY_MATCH_COUNT) {
      OutputManager.print(
        `${label} (${formatCurrency(prize)}원) - ${
          this.#prizeCount[matchCount] || 0
        }개`
      );
    }
  }

  getLottos() {
    return this.#lottos;
  }

  getPrizeAmount() {
    return this.#prizeAmount;
  }

  getROI() {
    return parseFloat(
      ((this.#prizeAmount / this.#lottoAmount) * 100).toFixed(2)
    );
  }
}
