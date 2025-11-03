class BonusNumberValidator {
  static validate(input, winningNumbers) {
    const number = Number(input);

    // 숫자 여부
    if (Number.isNaN(number)) {
      throw new Error("[ERROR] 보너스 번호는 숫자여야 합니다.");
    }

    // 범위 검증
    if (number < 1 || number > 45) {
      throw new Error("[ERROR] 보너스 번호는 1부터 45 사이의 숫자여야 합니다.");
    }

    // 당첨 번호와 중복 불가
    if (winningNumbers.includes(number)) {
      throw new Error("[ERROR] 보너스 번호는 당첨 번호와 중복될 수 없습니다.");
    }

    return number;
  }
}

export default BonusNumberValidator;
