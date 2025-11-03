export default class LottoResult {
  #rankCounts;
  #totalPrize;
  #yield;

  constructor(rankCounts, totalPrize, yield) {
    this.#rankCounts = rankCounts;
    this.#totalPrize = totalPrize;
    this.#yield = yield;
  }
}
