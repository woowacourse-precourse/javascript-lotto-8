export default class LottoResult {
  #rankCounts; //
  #totalPrize;
  #yieldRate;

  /**
   *
   * @param {Object<number, number>} rankCounts RANK를 키로 하는 당첨 개수 객체
   * @param {number} totalPrize
   * @param {number} yieldRate
   */
  constructor(rankCounts, totalPrize, yieldRate) {
    this.#rankCounts = rankCounts;
    this.#totalPrize = totalPrize;
    this.#yieldRate = yieldRate;
  }

  get rankCounts() {
    return this.#rankCounts;
  }

  get totalPrize() {
    return this.#totalPrize;
  }

  get yieldRate() {
    return this.#yieldRate;
  }
}
