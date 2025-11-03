import { RANK, PRIZE_MONEY } from "./constants.js";

class LottoResult {
  #lottos;
  #winningNum;
  #winningCnt;
  #totalPrice;

  constructor(lottos, winningNum) {
    this.#lottos = lottos;
    this.#winningNum = winningNum;
    this.#winningCnt = [0, 0, 0, 0, 0];
    this.#totalPrice = 0;
    this.#calculate();
  }

  #calculate() {
    this.#lottos.forEach((lotto) => {
      const rank = this.#countWinning(lotto);
      if (rank !== -1) {
        this.#winningCnt[rank]++;
        this.#totalPrice += PRIZE_MONEY[rank];
      }
    });
  }

  #countWinning(lotto) {
    const lottoNumber = lotto.get();
    const winningNumber = this.#winningNum.getNumbers();
    const bonusNumber = this.#winningNum.getBonusNumber();
    const winningCount = lottoNumber.filter((num) =>
      winningNumber.includes(num)
    ).length;
    const hasBonus = lottoNumber.includes(bonusNumber);

    if (winningCount == 3) return RANK.FIFTH;
    if (winningCount == 4) return RANK.FOURTH;
    if (winningCount == 5 && !hasBonus) return RANK.THIRD;
    if (winningCount == 5) return RANK.SECOND;
    if (winningCount == 6) return RANK.FIRST;
    return -1;
  }

  getWinningCnt() {
    return this.#winningCnt;
  }

  getTotalPrice() {
    return this.#totalPrice;
  }
}

export default LottoResult;
