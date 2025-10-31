export default class TotalLotto {
  #totalNumber;  
  #lottos;
  #lottoResult;

  /**
   * @param {Number} money 
   */
  constructor(money) {
    this.#validate(money);
    this.#totalNumber = Number(money/1000);
  }

  /**
   * @param {Number} money 
   */
  #validate(money) {
    if (money < 1000)
      throw new Error('[ERROR] 1000원 보다 작은 금액은 안돼.');
    
    // 최대 금액 아직 미설정.
    // if (money > MAX_MONEY)
    //   throw new Error("");

    if (money % 1000 !== 0)
      throw new Error('[ERROR] 1000원 단위로 입력하쇼.');
  }

  getTotalNumber() {
    return this.#totalNumber;
  }
  
  setLottos(lottos) {
    this.#lottos = lottos;
  }

  getLottos() {
    const nums = Array.from(this.#lottos);
    return nums;
  }
}
