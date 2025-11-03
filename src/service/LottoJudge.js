import { getRank } from "../model/Rank.js";

class LottoJudge {
  constructor(winningNumbers, bonusNumber) {
    this.#validate(winningNumbers, bonusNumber);
    this.winningNumbers = winningNumbers;
    this.bonusNumber = bonusNumber;
  }

  #validate(winningNumbers, bonusNumber) {
    if (winningNumbers.includes(bonusNumber)) {
      throw new Error("[ERROR] 보너스 번호는 당첨 번호와 중복될 수 없습니다.");
    }
  }

  judge(lotto) {
    const numbers = lotto.getNumbers();
    const matchCount = numbers.filter((num) =>
      this.winningNumbers.includes(num)
    ).length;
    const hasBonus = numbers.includes(this.bonusNumber);

    return getRank(matchCount, hasBonus);
  }
}

export default LottoJudge;
