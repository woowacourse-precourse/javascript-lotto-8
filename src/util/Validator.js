const Validator = {
  validatePurchaseAmount(input) {
    const amount = Number(input);

    if (isNaN(amount)) {
      throw new Error("[ERROR] 구입 금액은 숫자여야 합니다.");
    }

    if (amount <= 0) {
      throw new Error("[ERROR] 구입 금액은 0보다 커야 합니다.");
    }

    if (amount % 1000 !== 0) {
      throw new Error("[ERROR] 구입 금액은 1,000원 단위로 입력해야 합니다.");
    }

    return amount;
  },

  validateWinningNumbers(winningNumbers) {
    if (winningNumbers.length !== 6) {
      throw new Error("[ERROR] 로또 번호는 6개여야 합니다.");
    }

    const uniqueNumbers = new Set(winningNumbers);
    if (uniqueNumbers.size !== winningNumbers.length) {
      throw new Error("[ERROR] 로또 번호는 중복될 수 없습니다.");
    }

    winningNumbers.forEach((num) => {
      if (isNaN(num)) {
        throw new Error("[ERROR] 로또 번호는 숫자만 입력해야 합니다.");
      }

      if (num < 1 || num > 45) {
        throw new Error("[ERROR] 로또 번호는 1부터 45 사이의 숫자여야 합니다.");
      }
    });
  },

  validateBonusNumber(bonusNumber) {
    const number = Number(bonusNumber);

    if (isNaN(number)) {
      throw new Error("[ERROR] 보너스 번호는 숫자여야 합니다.");
    }

    if (number < 1 || number > 45) {
      throw new Error("[ERROR] 로또 번호는 1부터 45 사이의 숫자여야 합니다.");
    }
  },
};

export default Validator;
