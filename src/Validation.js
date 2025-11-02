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

  /**
   * 당첨 번호 입력의 유효성을 검사합니다.
   * @param {string} input - 사용자가 입력한 당첨 번호 문자열 (예: '1,2,3,4,5,6')
   * @returns {number[]} - 유효성 검사를 통과한 숫자 배열
   * @throws {Error} - 유효성 검사 실패 시
   */
  static validateWinningNumbers(input) {
    const numbers = input.split(',').map(Number);

    if (numbers.length !== LOTTO_SETTINGS.numberCount) {
      throw new Error(ERROR_MESSAGES.invalidWinningLength);
    }

    if (numbers.some((n) => isNaN(n) || n === 0 || !Number.isInteger(n))) {
      throw new Error(ERROR_MESSAGES.invalidWinningNumber);
    }

    if (numbers.some((n) => n < LOTTO_SETTINGS.minNumber || n > LOTTO_SETTINGS.maxNumber)) {
      throw new Error(ERROR_MESSAGES.invalidWinningRange);
    }

    const uniqueNumbers = new Set(numbers);
    if (uniqueNumbers.size !== numbers.length) {
      throw new Error(ERROR_MESSAGES.duplicateWinningNumbers);
    }

    return numbers;
  }
}

export default Validation;
