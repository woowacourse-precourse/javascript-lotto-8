import { MAX_MONEY, MONEY_UNIT } from "../constant/constantValue.js";

export default class TotalLotto {
  #totalNumber;  
  #lottos;
  #result;

  constructor(money) {
    this.#validate(money);
    this.#totalNumber = Number(money/MONEY_UNIT);
    this.#result = {1:0, 2:0, 3:0, 4:0, 5:0};
  }

  #validate(money) {
    if (Number.isNaN(money))
      throw new Error(`[ERROR] ${MONEY_UNIT} ~ ${MAX_MONEY} 범위의 숫자를 입력해주세요.`);

    if (money < MONEY_UNIT)
      throw new Error(`[ERROR] ${MONEY_UNIT}원 보다 큰 금액을 입력해주세요.`);
    
    if (money % MONEY_UNIT !== 0)
      throw new Error(`[ERROR] ${MONEY_UNIT}원 단위로 입력해주세요.`);
    
    if (money > MAX_MONEY)
      throw new Error(`[ERROR] ${MAX_MONEY}원 보다 작은 금액을 입력하세요.`);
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

  updateResult(rank) {
    this.#result[rank]++;
  }

  getResult() {
    return this.#result;
  }
}
