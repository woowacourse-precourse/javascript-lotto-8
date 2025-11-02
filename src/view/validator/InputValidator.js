import LottoConstants from '../../domain/constants/LottoConstants';

export default class InputValidator {
  static LOTTO_PRICE = 1000;

  /**
   * 입력값이 비어있지 않은지 검증합니다.
   * @param {string} input - 검증할 입력값
   * @throws {Error} 입력값이 null, undefined, 빈 문자열, 또는 공백만 있는 경우
   */
  static validateNotEmpty(input) {
    if (!input || !input.trim()) {
      throw new Error('[ERROR] 입력값이 비어있습니다.');
    }
  }

  /**
   * 값이 숫자로 변환 가능한지 검증합니다.
   * @param {*} value - 검증할 값
   * @throws {Error} 값이 NaN이거나 빈 문자열인 경우
   */
  static validateNumeric(value) {
    if (isNaN(value) || value === '') {
      throw new Error('[ERROR] 숫자를 입력해주세요.');
    }
  }

  /**
   * 구입 금액이 1,000원 단위인지 검증합니다.
   * @param {string} amount - 검증할 구입 금액 (문자열)
   * @throws {Error} 금액이 1,000원 단위가 아니거나 음수인 경우
   */
  static validatePurchaseAmount(amount) {
    this.validateNotEmpty(amount);
    this.validateNumeric(amount);

    const numericAmount = Number(amount);
    if (numericAmount < this.LOTTO_PRICE) {
      throw new Error('[ERROR] 구입 금액은 최소 1,000원 이상이어야 합니다.');
    }

    if (numericAmount % this.LOTTO_PRICE !== 0) {
      throw new Error('[ERROR] 구입 금액은 1,000원 단위로 입력해주세요.');
    }
  }

  /**
   * 당첨 번호 형식을 검증합니다.
   * @param {string[]} numbers - 검증할 당첨 번호 배열
   * @throws {Error} 번호가 6개가 아니거나 비어있는 경우
   */
  static validateWinningNumbersFormat(numbers) {
    if (!Array.isArray(numbers)) {
      throw new Error('[ERROR] 당첨 번호 형식이 올바르지 않습니다.');
    }

    if (numbers.length !== LottoConstants.NUMBERS_COUNT) {
      throw new Error('[ERROR] 당첨 번호는 6개여야 합니다.');
    }

    numbers.forEach((number) => {
      this.validateNotEmpty(number);
    });
  }

  /**
   * 보너스 번호 형식을 검증합니다.
   * @param {string} bonusNumber - 검증할 보너스 번호 (문자열)
   * @throws {Error} 보너스 번호가 비어있거나 숫자가 아닌 경우
   */
  static validateBonusNumberFormat(bonusNumber) {
    this.validateNotEmpty(bonusNumber);
    this.validateNumeric(bonusNumber);
  }
}
