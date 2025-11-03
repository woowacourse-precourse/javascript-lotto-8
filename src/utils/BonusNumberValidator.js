import { ERRORS, LOTTO } from "../constants/index.js";

export class BonusNumberValidator {
  validateBonusNumber(input, winningNumbers) {
    const bonusNumber = parseInt(input);
    this.validateFormat(input, bonusNumber);
    this.validateRange(bonusNumber);
    this.validateDuplicate(bonusNumber, winningNumbers);
  }

  validateFormat(input, bonusNumber) {
    if (input == "" || input.trim() === "") {
      throw new Error(ERRORS.BONUS_NUMBER_FORMAT);
    }

    if (isNaN(bonusNumber) || input !== bonusNumber.toString()) {
      throw new Error(ERRORS.BONUS_NUMBER_FORMAT);
    }
  }

  validateRange(bonusNumber) {
    if (bonusNumber < LOTTO.MIN_NUMBER || bonusNumber > LOTTO.MAX_NUMBER) {
      throw new Error(ERRORS.BONUS_NUMBER_RANGE);
    }
  }
  validateDuplicate(bonusNumber, winningNumbers) {
    if (winningNumbers.includes(bonusNumber)) {
      throw new Error(ERRORS.BONUS_NUMBER_DUPLICATE);
    }
  }
}
