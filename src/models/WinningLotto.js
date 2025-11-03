import { ERROR_MESSAGE } from '../constants/errorMessage.js';

export default class WinningLotto {
  #winningLotto;
  #bonusNumber;

  /**
   *
   * @param {string} winningLotto
   * @param {number} bonusNumber
   */
  constructor(winningLotto, bonusNumber) {
    this.#validateWinningNumbers(winningLotto);
    this.#winningLotto = winningLotto.split(',').map(Number);
    this.#validateBonusNumber(bonusNumber);
    this.#bonusNumber = bonusNumber;
  }

  get winningLotto() {
    return this.#winningLotto;
  }

  get bonusNumber() {
    return this.#bonusNumber;
  }

  #validateWinningNumbers(winningLotto) {
    // 쉼표 구분자를 보유하고 있는지 검사
    if (!winningLotto.includes(',')) {
      throw new Error(ERROR_MESSAGE.WINNING_NUMBER_FORMAT);
    }

    const winningArray = winningLotto.split(',').map(Number);

    // 당첨 번호가 배열인지 검사
    if (!Array.isArray(winningArray)) {
      throw new Error(ERROR_MESSAGE.WINNING_NUMBER_FORMAT);
    }

    // 당첨 번호 개수 검사
    if (winningArray.length !== 6) {
      throw new Error(ERROR_MESSAGE.WINNING_NUMBER_COUNT);
    }

    // 당첨 번호 숫자 검사
    if (
      winningArray.some((number) => typeof number !== 'number' || isNaN(number))
    ) {
      throw new Error(ERROR_MESSAGE.WINNING_NUMBER_NOT_NUMBER);
    }

    // 당첨 번호 중복 검사
    if (new Set(winningArray).size !== winningArray.length) {
      throw new Error(ERROR_MESSAGE.WINNING_NUMBER_DUPLICATE);
    }

    // 당첨 번호 범위 검사
    if (winningArray.some((number) => number < 1 || number > 45)) {
      throw new Error(ERROR_MESSAGE.WINNING_NUMBER_RANGE);
    }
  }

  #validateBonusNumber(bonusNumber) {
    // 보너스 번호 숫자 검사
    if (typeof bonusNumber !== 'number' || isNaN(bonusNumber)) {
      throw new Error(ERROR_MESSAGE.BONUS_NUMBER_NOT_NUMBER);
    }

    // 보너스 번호 범위 검사
    if (bonusNumber < 1 || bonusNumber > 45) {
      throw new Error(ERROR_MESSAGE.BONUS_NUMBER_RANGE);
    }

    // 보너스 번호 중복 검사
    if (this.#winningLotto.includes(bonusNumber)) {
      throw new Error(ERROR_MESSAGE.BONUS_NUMBER_DUPLICATE);
    }
  }
}
