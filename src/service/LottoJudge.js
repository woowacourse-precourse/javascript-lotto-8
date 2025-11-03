import { getRank } from "../model/Rank.js";

class LottoJudge {
  constructor(winningNumbers, bonusNumber) {
    this.winningNumbers = winningNumbers;
    this.bonusNumber = bonusNumber;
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
