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
    const winningPrice = [5000, 50000, 1500000, 30000000, 2000000000];
    this.#lottos.forEach((lotto) => {
      const rank = this.#countWinning(lotto);
      if (rank !== -1) {
        this.#winningCnt[rank]++;
        this.#totalPrice += winningPrice[rank];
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

    if (winningCount == 3) return 0;
    if (winningCount == 4) return 1;
    if (winningCount == 5 && !hasBonus) return 2;
    if (winningCount == 5) return 3;
    if (winningCount == 6) return 4;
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
