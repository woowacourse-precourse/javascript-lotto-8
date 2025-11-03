class Validator {
  static Input(input) {
    const amount = Number(input);

    if (input.trim() === "") {
      throw new Error("[ERROR] 입력값이 비어있습니다.");
    }

    if (isNaN(amount)) {
      throw new Error("[ERROR] 숫자를 입력해야 합니다.");
    }

    if (amount <= 0) {
      throw new Error("[ERROR] 구입 금액은 0보다 커야 합니다.");
    }

    if (amount % 1000 !== 0) {
      throw new Error("[ERROR] 구입 금액은 1,000원 단위여야 합니다.");
    }
  }

  static WinningNumbers(numbers) {
    if (numbers.length !== 6) {
      throw new Error("[ERROR] 당첨 번호는 6개여야 합니다.");
    }

    if (numbers.some(isNaN)) {
      throw new Error("[ERROR] 당첨 번호는 숫자여야 합니다.");
    }

    if (numbers.some((num) => num < 1 || num > 45)) {
      throw new Error("[ERROR] 로또 번호는 1부터 45 사이의 숫자여야 합니다.");
    }

    if (new Set(numbers).size !== 6) {
      throw new Error("[ERROR] 당첨 번호는 중복되지 않아야 합니다.");
    }
  }

  static BonusNumber(bonusNumber, winningNumbers) {
    if (isNaN(bonusNumber)) {
      throw new Error("[ERROR] 보너스 번호는 숫자여야 합니다.");
    }

    if (bonusNumber < 1 || bonusNumber > 45) {
      throw new Error("[ERROR] 보너스 번호는 1부터 45 사이의 숫자여야 합니다.");
    }

    if (winningNumbers.includes(bonusNumber)) {
      throw new Error("[ERROR] 보너스 번호는 당첨 번호와 중복될 수 없습니다.");
    }
  }
}

export default Validator;
