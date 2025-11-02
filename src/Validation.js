import { ERROR_MESSAGES, LOTTO_SETTINGS } from './Constants.js';

class Validation {
  /**
   * 구입 금액의 유효성을 검사합니다.
   * @param {string} input - 구입 금액 문자열
   * @returns {number} - 유효성 검사를 통과한 구입 금액
   * @throws {Error} - 유효성 검사 실패 시
   */
  static validatePurchaseAmount(input) {
    const number = Number(input);

    if (isNaN(number) || input.trim() === '') {
      throw new Error(ERROR_MESSAGES.notANumber);
    }

    if (number <= 0) {
      throw new Error(ERROR_MESSAGES.notPositive);
    }

    if (number % LOTTO_SETTINGS.pricePerTicket !== 0) {
      throw new Error(ERROR_MESSAGES.notInThousands);
    }

    return number;
  }
}

export default Validation;
