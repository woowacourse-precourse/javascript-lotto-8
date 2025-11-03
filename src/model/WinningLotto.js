import Lotto from './Lotto.js';

class WinningLotto extends Lotto {
  #bonusNumber;
  #matchCount;

  constructor(numbers, bonusNumber) {
    super(numbers);
    this.#validateBonusNumber(bonusNumber);
    this.#bonusNumber = bonusNumber;
  }

  #validateBonusNumber(bonusNumber) {
    if (!Number.isInteger(bonusNumber))
      throw new Error('[ERROR] 보너스 번호는 숫자여야 합니다.');
    if (bonusNumber < 1 || bonusNumber > 45)
      throw new Error('[ERROR] 보너스 번호는 1부터 45 사이의 숫자여야 합니다.');
    if (this.numbers.includes(bonusNumber))
      throw new Error('[ERROR] 보너스 번호는 당첨 번호와 중복될 수 없습니다.');
  }

  get bonusNumber() {
    return this.#bonusNumber;
  }

  // 등수 확인
  checkRank(lottoTicketNumbers) {
    this.#matchCount = 0;
    lottoTicketNumbers.forEach(this.#incrementMatchCount, this);
    const matchCount = this.#matchCount;
    const hasBonus = lottoTicketNumbers.includes(this.#bonusNumber);

    if (matchCount === 6) return 1;
    if (matchCount === 5 && hasBonus) return 2;
    if (matchCount === 5) return 3;
    if (matchCount === 4) return 4;
    if (matchCount === 3) return 5;
    return 0;
  }

  #incrementMatchCount(number) {
    if (this.numbers.includes(number)) this.#matchCount++;
  }
}

export default WinningLotto;