import { LottoNumbersValidator } from "../utils/index.js";
import { BonusNumberValidator } from "../utils/index.js";

export class Draw {
  #winningNumbers;
  #bonusNumber;

  constructor(winningNumbers, bonusNumber) {
    const lottoValidator = new LottoNumbersValidator();
    lottoValidator.validateLottoNumbers(winningNumbers);

    const bonusValidator = new BonusNumberValidator();
    bonusValidator.validateBonusNumber(bonusNumber.toString(), winningNumbers);

    this.#winningNumbers = Object.freeze([...winningNumbers]);
    this.#bonusNumber = Object.freeze(bonusNumber);
  }

  getWinningNumbers() {
    return [...this.#winningNumbers];
  }

  getBonusNumber() {
    return this.#bonusNumber;
  }

  match(lotto) {
    const lottoNumbers = lotto.getNumbers();
    const count = this.countMatches(lottoNumbers);
    const hasBonus = this.hasBonusNumber(lottoNumbers);

    return { count, hasBonus };
  }

  countMatches(lottoNumbers) {
    return lottoNumbers.filter((x) => this.#winningNumbers.includes(x)).length;
  }

  hasBonusNumber(lottoNumbers) {
    return lottoNumbers.includes(this.#bonusNumber);
  }
}
