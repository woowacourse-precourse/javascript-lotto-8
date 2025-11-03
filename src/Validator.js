class Validator {
  static validateNumberFormat(value, errorMessage) {
    if (isNaN(value)) {
      throw new Error(errorMessage);
    }
  }

  static validateLottoNumberRange(number, errorMessage) {
    if (number < 1 || number > 45) {
      throw new Error(errorMessage);
    }
  }

  static validatePurchaseAmount(amount) {
    if (amount < 1000) {
      throw new Error("[ERROR] 구입 금액은 1,000원 이상이어야 합니다.");
    }
    if (amount % 1000 !== 0) {
      throw new Error("[ERROR] 구입 금액은 1,000원 단위여야 합니다.");
    }
  }

  static validateWinningNumbersCount(numbers) {
    if (numbers.length !== 6) {
      throw new Error("[ERROR] 당첨 번호는 6개여야 합니다.");
    }
  }

  static validateWinningNumbersRange(numbers) {
    numbers.forEach((number) => {
      Validator.validateLottoNumberRange(
        number,
        "[ERROR] 당첨 번호는 1부터 45 사이의 숫자여야 합니다."
      );
    });
  }

  static validateWinningNumbersDuplicate(numbers) {
    const uniqueNumbers = new Set(numbers);
    if (uniqueNumbers.size !== numbers.length) {
      throw new Error("[ERROR] 당첨 번호는 중복될 수 없습니다.");
    }
  }

  static validateWinningNumbers(numbers) {
    Validator.validateWinningNumbersCount(numbers);
    Validator.validateWinningNumbersRange(numbers);
    Validator.validateWinningNumbersDuplicate(numbers);
  }

  static validateBonusNumberRange(bonusNumber) {
    Validator.validateLottoNumberRange(
      bonusNumber,
      "[ERROR] 보너스 번호는 1부터 45 사이의 숫자여야 합니다."
    );
  }

  static validateBonusNumberDuplicate(bonusNumber, winningNumbers) {
    if (winningNumbers.includes(bonusNumber)) {
      throw new Error("[ERROR] 보너스 번호는 당첨 번호와 중복될 수 없습니다.");
    }
  }

  static validateBonusNumber(bonusNumber, winningNumbers) {
    Validator.validateBonusNumberRange(bonusNumber);
    Validator.validateBonusNumberDuplicate(bonusNumber, winningNumbers);
  }
}

export default Validator;
