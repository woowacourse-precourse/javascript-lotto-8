class PurchaseValidator {
  static validate(amount) {
    const number = Number(amount);

    if (Number.isNaN(number)) {
      throw new Error("[ERROR] 구입 금액은 숫자여야 합니다.");
    }
    if (number <= 0) {
      throw new Error("[ERROR] 구입 금액은 0보다 커야 합니다.");
    }
    if (number % 1000 !== 0) {
      throw new Error("[ERROR] 구입 금액은 1,000원 단위여야 합니다.");
    }

    return number;
  }
}

export default PurchaseValidator;
