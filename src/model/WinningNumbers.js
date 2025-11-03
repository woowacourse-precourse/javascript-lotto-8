import Lotto from "./Lotto.js";

export default class WinningNumbers{
  #lotto;
  #bonusNumber;

  /**
   * @param {Array} nums
   */
  constructor(nums) {
    this.#lotto = new Lotto(nums);
  }

  #validate(num) {
    const lottoNums = this.#lotto.getNums();
     
    if (num < 1 || num > 45) {
      throw new Error('[ERROR] 보너스 숫자도 1~45 범위를 맞춰주쇼.');  
    }

    if (Number.isNaN(num))
      throw new Error('[ERROR] 보너스 숫자도 숫자를 입력해주세요.');

    lottoNums.forEach(a => {
      if (a === num)
        throw new Error('[ERROR] 보너스 숫자랑 정답 숫자랑 겹침.');
    });
  }

  getNums() {
    return this.#lotto.getNums();
  }

  setBonusNumber(num) {
    this.#validate(num);
    this.#bonusNumber = num;
  }
  
  getBonusNumber() {
    return this.#bonusNumber;
  }
}