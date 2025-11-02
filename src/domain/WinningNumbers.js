import Lotto from './Lotto.js';
import LottoConstants from './constants/LottoConstants.js';

class WinningNumbers {
  #winningLotto;
  #bonusNumber;

  /**
   * 당첨 번호를 생성합니다.
   * @param {number[]} winningNumbers - 당첨 번호 배열 (6개)
   * @param {number} bonusNumber - 보너스 번호 (1개)
   * @throws {Error} 보너스 번호가 당첨 번호와 중복되거나, 범위를 벗어난 경우
   */
  constructor(winningNumbers, bonusNumber) {
    this.#winningLotto = new Lotto(winningNumbers);
    this.#validateBonusNumber(bonusNumber, winningNumbers);
    this.#bonusNumber = bonusNumber;
  }

  /**
   * 보너스 번호를 검증합니다.
   * 범위, 정수, 당첨 번호와의 중복을 확인합니다.
   * @private
   * @param {number} bonusNumber - 검증할 보너스 번호
   * @param {number[]} winningNumbers - 당첨 번호 배열
   * @throws {Error} 유효하지 않은 보너스 번호인 경우
   */
  #validateBonusNumber(bonusNumber, winningNumbers) {
    this.#validateBonusRange(bonusNumber);
    this.#validateBonusDuplicate(bonusNumber, winningNumbers);
  }

  /**
   * 보너스 번호 범위를 검증합니다.
   * @private
   * @param {number} bonusNumber - 검증할 보너스 번호
   * @throws {Error} 범위를 벗어난 경우
   */
  #validateBonusRange(bonusNumber) {
    if (
      !Number.isInteger(bonusNumber) ||
      bonusNumber < LottoConstants.MIN_NUMBER ||
      bonusNumber > LottoConstants.MAX_NUMBER
    ) {
      throw new Error('[ERROR] 보너스 번호는 1부터 45 사이의 숫자여야 합니다.');
    }
  }

  /**
   * 보너스 번호가 당첨 번호와 중복되지 않는지 검증합니다.
   * @private
   * @param {number} bonusNumber - 검증할 보너스 번호
   * @param {number[]} winningNumbers - 당첨 번호 배열
   * @throws {Error} 중복된 경우
   */
  #validateBonusDuplicate(bonusNumber, winningNumbers) {
    if (winningNumbers.includes(bonusNumber)) {
      throw new Error('[ERROR] 보너스 번호는 당첨 번호와 중복될 수 없습니다.');
    }
  }

  /**
   * 당첨 번호를 반환합니다.
   * @returns {number[]} 당첨 번호 배열 (오름차순 정렬됨)
   */
  get winningNumbers() {
    return this.#winningLotto.numbers;
  }

  /**
   * 보너스 번호를 반환합니다.
   * @returns {number} 보너스 번호
   */
  get bonusNumber() {
    return this.#bonusNumber;
  }
}

export default WinningNumbers;
